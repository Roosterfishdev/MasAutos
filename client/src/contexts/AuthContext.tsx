import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { User } from '@supabase/supabase-js'

interface ExtendedUser {
  id: string
  email: string
  role: string
  firstName?: string
  lastName?: string
  phone?: string
  agency?: any // Optional agency data for dealers
}

interface AuthContextType {
  user: ExtendedUser | null
  signUp: (email: string, password: string, userData: any) => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<ExtendedUser | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchUserProfile = async (supabaseUser: User, retryCount = 0) => {
    try {
      const response = await fetch(`/api/auth/profile/${supabaseUser.id}`)
      if (response.ok) {
        const profileData = await response.json()
        const extendedUser: ExtendedUser = {
          id: supabaseUser.id,
          email: supabaseUser.email!,
          role: profileData.user.role,
          firstName: profileData.user.firstName,
          lastName: profileData.user.lastName,
          phone: profileData.user.phone,
          ...(profileData.agency && { agency: profileData.agency })
        }
        setUser(extendedUser)

      } else if (response.status === 404 && retryCount < 3) {
        // Profile might not be created yet, retry after a short delay

        setTimeout(() => {
          fetchUserProfile(supabaseUser, retryCount + 1)
        }, 1000)
      } else {
        console.error('Failed to fetch user profile')
        setUser(null)
      }
    } catch (error) {
      console.error('Error fetching user profile:', error)
      setUser(null)
    }
  }

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchUserProfile(session.user)
      } else {
        setUser(null)
      }
      setLoading(false)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('Auth state changed:', event, session?.user?.email, session?.user?.id)
      
      if (session?.user) {
        // If this is a new signup, redirect to onboarding after profile fetch attempt
        if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
          try {
            await fetchUserProfile(session.user)
          } catch (error) {
            console.log('Profile fetch failed, user might need onboarding')
            // If we're not already on the onboarding page, redirect there
            if (!window.location.pathname.includes('/onboarding') && !window.location.pathname.includes('/dashboard')) {
              window.location.href = '/onboarding';
            }
          }
        } else {
          // Small delay to ensure profile creation is complete
          setTimeout(async () => {
            await fetchUserProfile(session.user)
          }, 500)
        }
      } else {
        setUser(null)
      }
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signUp = async (email: string, password: string, userData: any) => {
    const { error, data } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) throw error;

    // Create user profile in our custom table
    if (data.user) {
      const profileData = {
        id: data.user.id,
        email: data.user.email!,
        role: userData.role,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        ...(userData.agencyData && { agencyData: userData.agencyData })
      };

      const response = await fetch('/api/auth/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileData),
      })

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create user profile');
      }

      // Since email confirmation is disabled, the user should be immediately authenticated
      // The onAuthStateChange listener will handle updating the user state
    }
  }

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  const value = {
    user,
    signUp,
    signIn,
    signOut,
    loading,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}