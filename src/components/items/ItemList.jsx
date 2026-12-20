
import ItemCard from './ItemCard'
import EmptyState from '../common/EmptyState'

function ItemList({ items }) {
  if (!items.length) {
    return (
      <EmptyState
        title="등록된 미션이 없습니다."
        description="새로운 개발 미션을 등록해 보세요."
      />
    )
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  )
}

export default ItemList
