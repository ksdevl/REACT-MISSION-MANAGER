function Loading({ message = '불러오는 중...' }) {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      {message}
    </div>
  )
}

export default Loading
