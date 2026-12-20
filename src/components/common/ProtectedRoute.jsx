
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

function ProtectedRoute() {
  const { user, loading } = useAuth()

  // 로그인 상태 확인 중
  if (loading) {
    return <p>로그인 상태 확인 중...</p>
  }

  // 로그인하지 않았다면 로그인 페이지로 이동
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // 로그인했다면 하위 페이지 표시
  return <Outlet />
}

export default ProtectedRoute
