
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
      const { data, error } = isSignUp
        ? await signUp(email.trim(), password)
        : await signIn(email.trim(), password)

      if (error) {
        throw error
      }

      if (isSignUp) {
        setMessage('회원가입이 완료되었습니다. 로그인해 주세요.')
        setIsSignUp(false)
        setPassword('')
      } else {
        setMessage('로그인 성공!')
        navigate('/')
      }
    } catch (err) {
      setError(err.message || '인증 처리 중 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>{isSignUp ? '회원가입' : '로그인'}</h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email">이메일</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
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
              placeholder="6자 이상 입력"
              required
            />
          </div>

          {error && <p role="alert" className="error-message">{error}</p>}
          {message && <p role="status" className="success-message">{message}</p>}

          <button type="submit" disabled={loading}>
            {loading
              ? '처리 중...'
              : isSignUp
                ? '회원가입'
                : '로그인'}
          </button>
        </form>

        <p>
          {isSignUp
            ? '이미 계정이 있으신가요?'
            : '아직 계정이 없으신가요?'}

          <button
            type="button"
            className="text-button"
            onClick={() => {
              setIsSignUp(!isSignUp)
              setMessage('')
              setError('')
            }}
          >
            {isSignUp ? '로그인하기' : '회원가입하기'}
          </button>
        </p>
      </div>
    </div>
  )
}

export default Login
