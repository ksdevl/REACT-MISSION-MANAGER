import { Link, useNavigate, useParams } from 'react-router-dom'
import ItemForm from '../components/items/ItemForm'
import useItems from '../hooks/useItems'
import useItemDetail from '../hooks/useItemDetail'
import Loading from '../components/common/Loading'
import ErrorState from '../components/common/ErrorState'

function ItemEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { updateItem } = useItems()
  const { item, loading, error } = useItemDetail(id)

  const handleUpdate = async (itemData) => {
    const { data, error } = await updateItem(id, itemData)

    if (error) return { error }

    navigate(`/items/${data.id}`)

    return { data, error: null }
  }

  if (loading) {
    return <Loading message="수정할 미션 정보를 불러오는 중..." />
  }

  if (error || !item) {
    return (
      <div className="page-container">
        <ErrorState
          message={
            error
              ? `미션을 불러오지 못했습니다: ${error.message || error}`
              : '수정할 미션을 찾을 수 없습니다.'
          }
        >
          <Link to="/items">목록으로 돌아가기</Link>
        </ErrorState>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>미션 수정</h1>
          <p>미션 정보를 최신 상태로 업데이트하세요.</p>
        </div>
      </div>

      <div className="form-card">
        <ItemForm
          initialData={item}
          onSubmit={handleUpdate}
          submitLabel="수정 완료"
        />
      </div>

      <p>
        <Link to={`/items/${id}`}>취소</Link>
      </p>
    </div>
  )
}

export default ItemEditPage
