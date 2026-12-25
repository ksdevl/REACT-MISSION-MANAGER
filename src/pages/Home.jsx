
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import useItems from '../hooks/useItems'
import EmptyState from '../components/common/EmptyState'

function Home() {
  const { user } = useAuth()
  const { items, loading } = useItems()

  if (!user) {
    return (
      <section className="hero">
        <span className="hero-kicker">
          YOUR PERSONAL DEV WORKSPACE
        </span>

        <h1>
          작은 미션이 모여
          <br />
          큰 성장을 만듭니다.
        </h1>

        <p>
          개발 목표를 기록하고 진행 상황을 한눈에 확인하세요.
          오늘 해야 할 일을 정리하고 꾸준히 완성해 보세요.
        </p>

        <Link className="primary-button" to="/login">
          시작하기 →
        </Link>
      </section>
    )
  }

  const todo = items.filter((item) => item.status === 'todo').length
  const progress = items.filter(
    (item) => item.status === 'in_progress'
  ).length
  const done = items.filter((item) => item.status === 'done').length

  const recent = [...items].slice(0, 3)

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>나의 개발 대시보드</h1>
          <p>
            오늘도 한 걸음씩 성장해 볼까요? {user.email}님,
            환영합니다.
          </p>
        </div>

        <Link className="primary-button" to="/items/new">
          + 새 미션 만들기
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
            <span>시작 전</span>
            <strong>{todo}</strong>
          </div>

          <div className="stat-card">
            <span>진행 중</span>
            <strong>{progress}</strong>
          </div>

          <div className="stat-card">
            <span>완료</span>
            <strong>{done}</strong>
          </div>
        </div>
      )}

      <div className="page-heading">
        <div>
          <h2>최근 미션</h2>
          <p>최근에 등록한 개발 목표를 확인하세요.</p>
        </div>

        <Link to="/items">전체 보기 →</Link>
      </div>

      {loading ? null : recent.length > 0 ? (
        <div className="item-grid">
          {recent.map((item) => (
            <article className="item-card" key={item.id}>
              <div className="item-card-top">
                <span className={`status status-${item.status}`}>
                  {item.status === 'done'
                    ? '완료'
                    : item.status === 'in_progress'
                      ? '진행 중'
                      : '할 일'}
                </span>

                <span className={`priority priority-${item.priority}`}>
                  {item.priority === 'high'
                    ? '높음'
                    : item.priority === 'medium'
                      ? '보통'
                      : '낮음'}
                </span>
              </div>

              <h3>
                <Link to={`/items/${item.id}`}>
                  {item.title}
                </Link>
              </h3>

              <p>{item.description || '설명이 없습니다.'}</p>

              <div className="item-card-bottom">
                <span>{item.category}</span>

                <Link to={`/items/${item.id}`}>
                  상세 보기 →
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          title="첫 번째 미션을 만들어 보세요"
          description="작은 목표부터 등록하면 학습 흐름을 쉽게 관리할 수 있어요."
        >
          <Link className="primary-button" to="/items/new">
            미션 등록하기
          </Link>
        </EmptyState>
      )}
    </div>
  )
}

export default Home
