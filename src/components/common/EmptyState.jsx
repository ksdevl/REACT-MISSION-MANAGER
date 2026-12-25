
function EmptyState({
  title = '등록된 항목이 없습니다.',
  description = '새로운 항목을 등록해 보세요.',
  children,
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">📭</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  )
}

export default EmptyState
