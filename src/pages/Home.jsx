
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import useItems from '../hooks/useItems'

function Home() {
  const { user } = useAuth()
  const { items, loading } = useItems()

  if (!user) {
    return (
      <div className="hero">
        <h1>개발 미션 관리 서비스</h1>
        <p>나만의 개발 목표와 학습 과정을 관리해 보세요.</p>
        <Link className="primary-button" to="/login">
          시작하기
        </Link>
      </div>
    )
  }

  const todoCount = items.filter(
    (item) => item.status === 'todo'
  ).length

  const progressCount = items.filter(
    (item) => item.status === 'in_progress'
  ).length

  const doneCount = items.filter(
    (item) => item.status === 'done'
  ).length

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>나의 개발 대시보드</h1>
          <p>{user.email}님의 학습 현황입니다.</p>
        </div>

        <Link className="primary-button" to="/items/new">
          + 미션 등록
        </Link>
      </div>

      {loading ? (
        <p>통계를 불러오는 중...</p>
      ) : (
        <div className="stats-grid">
          <div className="stat-card">
            <span>전체 미션</span>
            <strong>{items.length}</strong>
          </div>

          <div className="stat-card">
            <span>할 일</span>
            <strong>{todoCount}</strong>
          </div>

          <div className="stat-card">
            <span>진행 중</span>
            <strong>{progressCount}</strong>
          </div>

          <div className="stat-card">
            <span>완료</span>
            <strong>{doneCount}</strong>
          </div>
        </div>
      )}

      <Link to="/items">내 미션 전체 보기 →</Link>
    </div>
  )
}

export default Home
