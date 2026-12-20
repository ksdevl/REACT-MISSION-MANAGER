
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import useItems from '../hooks/useItems'
import ItemFilter from '../components/items/ItemFilter'
import ItemList from '../components/items/ItemList'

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

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority
      )
    })
  }, [items, filters])

  if (loading) {
    return <p>미션 목록을 불러오는 중...</p>
  }

  if (error) {
    return (
      <div>
        <p>오류: {error}</p>
        <button onClick={fetchItems}>다시 시도</button>
      </div>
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

      <ItemFilter
        filters={filters}
        onChange={setFilters}
      />

      <p>검색 결과: {filteredItems.length}개</p>

      <ItemList items={filteredItems} />
    </div>
  )
}

export default ItemListPage
