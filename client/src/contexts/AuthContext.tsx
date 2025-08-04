import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { User } from '@supabase/supabase-js'

interface ExtendedUser {
  id: string
  email: string
  role: string | null // Allow null for new users who need onboarding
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
  refreshUser: () => Promise<void>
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

      } else if (response.status === 404) {
        // User profile doesn't exist, this is a new user who needs onboarding
        console.log('New user detected - profile not found, needs onboarding', supabaseUser.email)
        
        // Create a minimal user object with just Supabase auth data
        const newUser: ExtendedUser = {
          id: supabaseUser.id,
          email: supabaseUser.email!,
          role: null, // No role set yet - indicates needs onboarding
          firstName: undefined,
          lastName: undefined,
          phone: undefined,
        }
        setUser(newUser)
        
        // Only redirect to onboarding if we're not in a modal signup flow
        // Check if this is a modal-triggered signup by looking for the auth modal element
        const authModal = document.querySelector('[data-auth-modal]');
        console.log('🔍 Modal check:', { authModal, display: authModal ? window.getComputedStyle(authModal).display : 'N/A' });
        const isModalOpen = authModal && window.getComputedStyle(authModal).display !== 'none';
        
        console.log('🚀 Redirect check:', { 
          pathname: window.location.pathname, 
          hasOnboarding: window.location.pathname.includes('/onboarding'),
          userRole: newUser.role,
          isModalOpen,
          shouldRedirect: !window.location.pathname.includes('/onboarding') && !newUser.role && !isModalOpen
        });
        
        // TEMPORARILY DISABLED FOR DEBUGGING
        console.log('🛑 REDIRECT TEMPORARILY DISABLED FOR DEBUGGING');
        
        /* if (!window.location.pathname.includes('/onboarding') && !newUser.role && !isModalOpen) {
          console.log('❌ REDIRECTING new user to onboarding...', window.location.pathname)
          // Use setTimeout to ensure the auth state is properly set before redirect
          setTimeout(() => {
            console.log('❌ EXECUTING redirect to onboarding...')
            window.location.href = '/onboarding';
          }, 200);
        } else if (isModalOpen) {
          console.log('✅ Modal signup detected - deferring onboarding redirect');
        } else {
          console.log('✅ No redirect needed');
        } */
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
        // Special handling for OAuth sign-ins (like Google)
        if (event === 'SIGNED_IN') {
          console.log('New sign-in detected, checking user profile...')
          // Check if this is a new OAuth user by trying to fetch their profile
          await fetchUserProfile(session.user)
        } else {
          await fetchUserProfile(session.user)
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

      // Set user state immediately to prevent redirect
      const newUser: ExtendedUser = {
        id: data.user.id,
        email: data.user.email!,
        role: userData.role,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        ...(userData.agencyData && { agency: userData.agencyData })
      };
      setUser(newUser);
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

  const refreshUser = async () => {
    console.log('RefreshUser called');
    const { data: { session } } = await supabase.auth.getSession()
    if (session?.user) {
      console.log('Fetching profile for user:', session.user.id);
      await fetchUserProfile(session.user)
      console.log('Profile fetched, new user state:', user);
    }
  }

  const value = {
    user,
    signUp,
    signIn,
    signOut,
    refreshUser,
    loading,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}