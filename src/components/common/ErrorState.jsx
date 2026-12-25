function ErrorState({
  message = '문제가 발생했습니다.',
  onRetry,
  children,
}) {
  return (
    <div className="error-state" role="alert">
      <p>{message}</p>

      {onRetry && (
        <button type="button" onClick={onRetry}>
          다시 시도
        </button>
      )}

      {children}
    </div>
  )
}

export default ErrorState
