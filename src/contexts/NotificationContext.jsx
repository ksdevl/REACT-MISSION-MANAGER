
import {
  createContext,
  useContext,
  useState,
  useCallback,
} from 'react'

const NotificationContext = createContext(null)

export function NotificationProvider({ children }) {
  const [notification, setNotification] = useState(null)

  const notify = useCallback((message, type = 'success') => {
    setNotification({
      message,
      type,
      id: Date.now(),
    })
  }, [])

  const clearNotification = useCallback(() => {
    setNotification(null)
  }, [])

  return (
    <NotificationContext.Provider
      value={{
        notification,
        notify,
        clearNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotification() {
  const context = useContext(NotificationContext)

  if (!context) {
    throw new Error(
      'useNotification은 NotificationProvider 내부에서 사용해야 합니다.'
    )
  }

  return context
}
