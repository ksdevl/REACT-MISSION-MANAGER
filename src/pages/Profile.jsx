
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function Profile() {
  const { user } = useAuth()

  return (
    <div className="page-container">
      <h1>내 프로필</h1>

      <section className="profile-card">
        <h2>계정 정보</h2>

        <p>
          <strong>이메일:</strong> {user?.email}
        </p>

        <p>
          <strong>사용자 ID:</strong> {user?.id}
        </p>

        <p>
          <strong>가입일:</strong>{' '}
          {user?.created_at
            ? new Date(user.created_at).toLocaleDateString('ko-KR')
            : '-'}
        </p>
      </section>

      <Link to="/items">내 미션 관리하기</Link>
    </div>
  )
}

export default Profile
