import { useContext } from 'react'
import NotificationContext from '../contexts/NotificationContext'

export function useNotification() {
  const context = useContext(NotificationContext)

  if (!context) {
    throw new Error(
      'useNotification은 NotificationProvider 내부에서 사용해야 합니다.'
    )
  }

  return context
}