

import { useEffect } from 'react'
import { useNotification } from '../../hooks/useNotification'

function Notification() {
  const { notification, clearNotification } = useNotification()

  useEffect(() => {
    if (!notification) return

    const timer = setTimeout(() => {
      clearNotification()
    }, 3000)

    return () => clearTimeout(timer)
  }, [notification, clearNotification])

  if (!notification) return null

  return (
    <div
      className={`notification notification-${notification.type}`}
      role="status"
      aria-live="polite"
    >
      <span>{notification.message}</span>

      <button
        type="button"
        onClick={clearNotification}
        aria-label="알림 닫기"
      >
        ×
      </button>
    </div>
  )
}

export default Notification
