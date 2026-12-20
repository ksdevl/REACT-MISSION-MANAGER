
function ItemFilter({ filters, onChange }) {
  const handleChange = (key, value) => {
    onChange({
      ...filters,
      [key]: value,
    })
  }

  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="미션 제목 검색"
        value={filters.search}
        onChange={(e) => handleChange('search', e.target.value)}
      />

      <select
        value={filters.status}
        onChange={(e) => handleChange('status', e.target.value)}
      >
        <option value="all">전체 상태</option>
        <option value="todo">할 일</option>
        <option value="in_progress">진행 중</option>
        <option value="done">완료</option>
      </select>

      <select
        value={filters.priority}
        onChange={(e) => handleChange('priority', e.target.value)}
      >
        <option value="all">전체 우선순위</option>
        <option value="low">낮음</option>
        <option value="medium">보통</option>
        <option value="high">높음</option>
      </select>

      <button
        type="button"
        onClick={() => onChange({
          search: '',
          status: 'all',
          priority: 'all',
        })}
      >
        초기화
      </button>
    </div>
  )
}

export default ItemFilter
