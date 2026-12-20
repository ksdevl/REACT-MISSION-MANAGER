
import { useNotification } from '../../contexts/NotificationContext'

function Notification() {
  const { notification, clearNotification } = useNotification()

  if (!notification) return null

  return (
    <div
      className={`notification notification-${notification.type}`}
      role="status"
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
