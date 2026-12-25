import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import Loading from './Loading'

function ProtectedRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return <Loading message="로그인 상태를 확인하고 있습니다..." />
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
