import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import useItems from '../hooks/useItems'
import ItemFilter from '../components/items/ItemFilter'
import ItemList from '../components/items/ItemList'
import Loading from '../components/common/Loading'
import ErrorState from '../components/common/ErrorState'

function ItemListPage() {
  const { items, loading, error, fetchItems } = useItems()

  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    priority: 'all',
  })

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(filters.search.toLowerCase())

      const matchesStatus =
        filters.status === 'all' ||
        item.status === filters.status

      const matchesPriority =
        filters.priority === 'all' ||
        item.priority === filters.priority

      return matchesSearch && matchesStatus && matchesPriority
    })
  }, [items, filters])

  if (loading) {
    return <Loading message="미션 목록을 불러오는 중..." />
  }

  if (error) {
    return (
      <ErrorState
        message={`미션 목록을 불러오지 못했습니다: ${error.message || error}`}
        onRetry={fetchItems}
      />
    )
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>내 개발 미션</h1>
          <p>나의 개발 학습 현황을 관리해 보세요.</p>
        </div>

        <Link className="primary-button" to="/items/new">
          + 새 미션 등록
        </Link>
      </div>

      <ItemFilter filters={filters} onChange={setFilters} />

      <p>검색 결과: {filteredItems.length}개</p>

      <ItemList items={filteredItems} />
    </div>
  )
}

export default ItemListPage
