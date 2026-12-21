
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function Login() {
  const navigate = useNavigate()
  const { signUp, signIn } = useAuth()

  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    setMessage('')
    setError('')

    if (!email.trim() || !password) {
      setError('이메일과 비밀번호를 모두 입력해 주세요.')
      return
    }

    if (password.length < 6) {
      setError('비밀번호는 6자 이상이어야 합니다.')
      return
    }

    setLoading(true)

    try {
      if (isSignUp) {
        const result = await signUp(email, password)

        if (result.requiresEmailConfirmation) {
          setMessage(
            '회원가입이 완료되었습니다. 이메일로 전송된 인증 링크를 확인해 주세요.'
          )
        } else {
          setMessage(
            '회원가입 및 로그인이 완료되었습니다.'
          )
        }

        setPassword('')
        setIsSignUp(false)
      } else {
        const { error } = await signIn(email, password)

        if (error) throw error

        navigate('/')
      }
    } catch (err) {
      setError(
        err.message || '인증 처리 중 오류가 발생했습니다.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <section className="auth-card">
        <div className="auth-brand">
          <span className="logo-mark">M</span>
          <h1>
            {isSignUp ? '새 계정 만들기' : '다시 만나서 반가워요'}
          </h1>
          <p>
            {isSignUp
              ? '개발 목표를 기록하고 꾸준히 성장해 보세요.'
              : '로그인하고 오늘의 개발 미션을 이어가세요.'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email">이메일 주소</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              autoComplete="email"
              required
            />
          </div>

          <div>
            <label htmlFor="password">비밀번호</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="6자 이상 입력해 주세요"
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              required
            />
          </div>

          {error && (
            <p role="alert" className="error-message">
              {error}
            </p>
          )}

          {message && (
            <p role="status" className="success-message">
              {message}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading
              ? '처리 중...'
              : isSignUp
                ? '회원가입하기'
                : '로그인하기'}
          </button>
        </form>

        <p>
          {isSignUp
            ? '이미 계정이 있으신가요?'
            : '아직 계정이 없으신가요?'}

          {' '}

          <button
            type="button"
            className="text-button"
            onClick={() => {
              setIsSignUp(!isSignUp)
              setMessage('')
              setError('')
            }}
          >
            {isSignUp ? '로그인' : '회원가입'}
          </button>
        </p>
      </section>
    </div>
  )
}

export default Login
