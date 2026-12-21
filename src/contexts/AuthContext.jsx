
import { useEffect, useState } from 'react'
import AuthContext from './AuthContext'
import { supabase } from '../lib/supabase'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    async function getInitialSession() {
      const { data, error } = await supabase.auth.getSession()

      if (!mounted) return

      if (error) {
        console.error('로그인 상태 확인 오류:', error)
      }

      setUser(data?.session?.user ?? null)
      setLoading(false)
    }

    getInitialSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return

      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  // 회원가입
  const signUp = async (email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    })

    if (error) throw error

    return {
      user: data.user,
      session: data.session,
      requiresEmailConfirmation: !data.session && !!data.user,
    }
  }

  // 로그인
  const signIn = async (email, password) => {
    return await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
  }

  // 로그아웃
  const signOut = async () => {
    return await supabase.auth.signOut()
  }

  const value = {
    user,
    loading,
    signUp,
    signIn,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}