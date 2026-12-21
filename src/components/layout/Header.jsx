import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
function Header(){
 const {user,signOut}=useAuth(); const navigate=useNavigate()
 const handleLogout=async()=>{const {error}=await signOut();if(error){alert(`로그아웃 실패: ${error.message}`);return}navigate('/login')}
 return <header className="site-header"><div className="header-inner"><Link to="/" className="logo"><span className="logo-mark">M</span>Mission Manager</Link><nav className="main-nav"><NavLink to="/" end>대시보드</NavLink>{user&&<><NavLink to="/items">내 미션</NavLink><NavLink to="/items/new" className="nav-cta">+ 미션 등록</NavLink><NavLink to="/profile">프로필</NavLink></>}{!user?<NavLink to="/login" className="nav-cta">로그인</NavLink>:<button type="button" onClick={handleLogout}>로그아웃</button>}</nav></div></header>
}
export default Header
