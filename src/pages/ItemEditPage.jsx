
import { Link, useNavigate, useParams } from 'react-router-dom'
import ItemForm from '../components/items/ItemForm'
import useItems from '../hooks/useItems'
import useItemDetail from '../hooks/useItemDetail'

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
    return <p>미션 정보를 불러오는 중...</p>
  }

  if (error || !item) {
    return (
      <div>
        <h2>미션을 불러올 수 없습니다.</h2>
        <Link to="/items">목록으로 돌아가기</Link>
      </div>
    )
  }

  return (
    <div style={{ padding: '40px', maxWidth: '700px', margin: '0 auto' }}>
      <h1>미션 수정</h1>

      <ItemForm
        initialData={item}
        onSubmit={handleUpdate}
        submitLabel="수정 완료"
      />

      <p>
        <Link to={`/items/${id}`}>취소</Link>
      </p>
    </div>
  )
}

export default ItemEditPage
