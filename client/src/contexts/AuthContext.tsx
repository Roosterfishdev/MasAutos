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

  const fetchUserProfile = async (supabaseUser: User) => {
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
      console.log('Auth state changed:', event, session?.user?.email)
      
      if (session?.user) {
        await fetchUserProfile(session.user)
      } else {
        setUser(null)
      }
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signUp = async (email: string, password: string, userData: any) => {
    console.log('signUp called with:', { email, userData });
    
    const { error, data } = await supabase.auth.signUp({
      email,
      password,
    })

    console.log('Supabase signup result:', { error, user: data.user?.email });

    if (error) {
      console.error('Supabase signup error:', error);
      throw error;
    }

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

      console.log('Creating profile with data:', profileData);

      const response = await fetch('/api/auth/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileData),
      })

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Profile creation failed:', errorData);
        throw new Error(errorData.message || 'Failed to create user profile');
      }

      const profileResult = await response.json();
      console.log('Profile created successfully:', profileResult);

      // Since email confirmation is disabled, the user should be immediately authenticated
      // The onAuthStateChange listener will handle updating the user state
    } else {
      console.error('No user returned from Supabase signup');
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