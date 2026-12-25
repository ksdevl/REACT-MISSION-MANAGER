import { Link, useNavigate, useParams } from 'react-router-dom'
import useItemDetail from '../hooks/useItemDetail'
import useItems from '../hooks/useItems'
import Loading from '../components/common/Loading'
import ErrorState from '../components/common/ErrorState'

function ItemDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { item, loading, error } = useItemDetail(id)
  const { deleteItem } = useItems()

  const statusLabels = {
    todo: '할 일',
    in_progress: '진행 중',
    done: '완료',
  }

  const priorityLabels = {
    low: '낮음',
    medium: '보통',
    high: '높음',
  }

  const handleDelete = async () => {
    const confirmed = window.confirm(
      '정말 이 미션을 삭제하시겠습니까?'
    )

    if (!confirmed) return

    const { error } = await deleteItem(id)

    if (error) {
      alert(`삭제 실패: ${error.message}`)
      return
    }

    alert('미션이 삭제되었습니다.')
    navigate('/items')
  }

  if (loading) {
    return <Loading message="미션 정보를 불러오는 중..." />
  }

  if (error || !item) {
    return (
      <div className="page-container">
        <ErrorState
          message={
            error
              ? `미션 정보를 불러오지 못했습니다: ${error.message || error}`
              : '미션을 찾을 수 없습니다.'
          }
        >
          <Link to="/items">목록으로 돌아가기</Link>
        </ErrorState>
      </div>
    )
  }

  return (
    <div className="page-container">
      <section className="detail-card">
        <div className="item-card-top">
          <span className={`status status-${item.status}`}>
            {statusLabels[item.status]}
          </span>
          <span className={`priority priority-${item.priority}`}>
            {priorityLabels[item.priority]}
          </span>
        </div>

        <h1>{item.title}</h1>

        <p><strong>상세 설명:</strong></p>
        <p>{item.description || '설명이 없습니다.'}</p>

        <div className="detail-meta">
          <div>
            <span>카테고리</span>
            <strong>{item.category}</strong>
          </div>
          <div>
            <span>진행 상태</span>
            <strong>{statusLabels[item.status]}</strong>
          </div>
          <div>
            <span>우선순위</span>
            <strong>{priorityLabels[item.priority]}</strong>
          </div>

          <p>
            <strong>등록일:</strong>{' '}
            {new Date(item.created_at).toLocaleString('ko-KR')}
          </p>

          <div>
            <span>최종 수정일</span>{' '}
            {new Date(item.updated_at).toLocaleString('ko-KR')}
          </div>
        </div>

        <div className="detail-actions">
          <Link to="/items">목록</Link>
          <Link to={`/items/${id}/edit`}>미션 수정</Link>
          <button onClick={handleDelete}>미션 삭제</button>
        </div>
      </section>
    </div>
  )
}

export default ItemDetailPage
