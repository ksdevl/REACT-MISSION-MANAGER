
import { Link } from 'react-router-dom'

function ItemCard({ item }) {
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

  return (
    <article className="item-card">
      <div className="item-card-top">
        <span className={`status status-${item.status}`}>
          {statusLabels[item.status]}
        </span>

        <span className={`priority priority-${item.priority}`}>
          우선순위: {priorityLabels[item.priority]}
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
  )
}

export default ItemCard
