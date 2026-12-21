import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'

function useItems() {
  const { user } = useAuth()

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchItems = useCallback(async () => {
    if (!user) {
      setItems([])
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('items')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error

      setItems(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    let active = true

    Promise.resolve().then(() => {
      if (active) {
        return fetchItems()
      }
    })

    return () => {
      active = false
    }
  }, [fetchItems])

  const createItem = async (itemData) => {
    if (!user) {
      return { error: new Error('로그인이 필요합니다.') }
    }

    const { data, error } = await supabase
      .from('items')
      .insert([{
        ...itemData,
        user_id: user.id,
      }])
      .select()
      .single()

    if (error) return { error }

    setItems((prev) => [data, ...prev])

    return { data, error: null }
  }

  const updateItem = async (id, itemData) => {
    if (!user) {
      return { error: new Error('로그인이 필요합니다.') }
    }

    const { data, error } = await supabase
      .from('items')
      .update(itemData)
      .eq('id', id)
      .eq('user_id', user.id)
      .select()
      .single()

    if (error) return { error }

    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? data : item
      )
    )

    return { data, error: null }
  }

  const deleteItem = async (id) => {
    if (!user) {
      return { error: new Error('로그인이 필요합니다.') }
    }

    const { error } = await supabase
      .from('items')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id)

    if (error) return { error }

    setItems((prev) =>
      prev.filter((item) => item.id !== id)
    )

    return { error: null }
  }

  return {
    items,
    loading,
    error,
    fetchItems,
    createItem,
    updateItem,
    deleteItem,
  }
}

export default useItems