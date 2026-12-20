
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

function Header() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    const { error } = await signOut()

    if (error) {
      alert(`로그아웃 실패: ${error.message}`)
      return
    }

    navigate('/login')
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="logo">
          Mission Manager
        </Link>

        <nav className="main-nav">
          <NavLink to="/">홈</NavLink>

          {user && (
            <>
              <NavLink to="/items">미션 목록</NavLink>
              <NavLink to="/items/new">미션 등록</NavLink>
              <NavLink to="/profile">프로필</NavLink>
            </>
          )}

          {!user ? (
            <NavLink to="/login">로그인</NavLink>
          ) : (
            <button type="button" onClick={handleLogout}>
              로그아웃
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
