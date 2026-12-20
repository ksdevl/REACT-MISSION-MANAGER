
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 현재 로그인 상태 확인
    async function getInitialSession() {
      const { data, error } = await supabase.auth.getSession()

      if (error) {
        console.error('로그인 상태 확인 오류:', error)
      }

      setUser(data?.session?.user ?? null)
      setLoading(false)
    }

    getInitialSession()

    // 로그인 및 로그아웃 상태 변경 감지
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  // 회원가입
  const signUp = async (email, password) => {
    return await supabase.auth.signUp({
      email,
      password,
    })
  }

  // 로그인
  const signIn = async (email, password) => {
    return await supabase.auth.signInWithPassword({
      email,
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

// 다른 컴포넌트에서 로그인 정보 사용
export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth는 AuthProvider 내부에서 사용해야 합니다.'
    )
  }

  return context
}
