import {
  useState,
  useCallback,
} from 'react'

import NotificationContext from './NotificationContext'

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