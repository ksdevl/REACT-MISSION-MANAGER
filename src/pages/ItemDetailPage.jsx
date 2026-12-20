
import { Link, useNavigate, useParams } from 'react-router-dom'
import useItemDetail from '../hooks/useItemDetail'
import useItems from '../hooks/useItems'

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
    return <p>미션 정보를 불러오는 중...</p>
  }

  if (error || !item) {
    return (
      <div style={{ padding: '40px' }}>
        <h2>미션을 찾을 수 없습니다.</h2>
        <Link to="/items">목록으로 돌아가기</Link>
      </div>
    )
  }

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>{item.title}</h1>

      <p><strong>상세 설명:</strong></p>
      <p>{item.description || '설명이 없습니다.'}</p>

      <p>
        <strong>카테고리:</strong> {item.category}
      </p>

      <p>
        <strong>진행 상태:</strong> {statusLabels[item.status]}
      </p>

      <p>
        <strong>우선순위:</strong> {priorityLabels[item.priority]}
      </p>

      <p>
        <strong>등록일:</strong>{' '}
        {new Date(item.created_at).toLocaleString('ko-KR')}
      </p>

      <p>
        <strong>최종 수정일:</strong>{' '}
        {new Date(item.updated_at).toLocaleString('ko-KR')}
      </p>

      <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
        <Link to="/items">목록</Link>

        <Link to={`/items/${id}/edit`}>
          미션 수정
        </Link>

        <button onClick={handleDelete}>
          미션 삭제
        </button>
      </div>
    </div>
  )
}

export default ItemDetailPage
