
import { Link, useNavigate } from 'react-router-dom'
import ItemForm from '../components/items/ItemForm'
import useItems from '../hooks/useItems'

function ItemCreatePage() {
  const navigate = useNavigate()
  const { createItem } = useItems()

  const handleCreate = async (itemData) => {
    const { data, error } = await createItem(itemData)

    if (error) {
      return { error }
    }

    // 등록 성공 시 상세 페이지로 이동
    navigate(`/items/${data.id}`)

    return { data, error: null }
  }

  return (
    <div className="page-container">
      <div className="page-heading"><div><h1>새 미션 등록</h1><p>새로운 개발 목표를 추가하고 실행 계획을 정리하세요.</p></div></div>
      <div className="form-card">

      <ItemForm
        onSubmit={handleCreate}
        submitLabel="미션 등록하기"
      />
      </div>

      <div style={{ marginTop: '24px' }}>
        <Link to="/items">미션 목록으로 돌아가기</Link>
      </div>
    </div>
  )
}

export default ItemCreatePage
