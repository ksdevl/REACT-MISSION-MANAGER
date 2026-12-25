signupimport { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'

function useItemDetail(id) {
  const { user } = useAuth()

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchItem = useCallback(async () => {
    if (!user || !id) {
      setItem(null)
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    const { data, error } = await supabase
      .from('items')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id)
      .single()

    if (error) {
      setError(error.message)
      setItem(null)
    } else {
      setItem(data)
    }

    setLoading(false)
  }, [id, user])

  useEffect(() => {
    let active = true

    Promise.resolve().then(() => {
      if (active) {
        return fetchItem()
      }
    })

    return () => {
      active = false
    }
  }, [fetchItem])

  return {
    item,
    loading,
    error,
    fetchItem,
    setItem,
  }
}

export default useItemDetail