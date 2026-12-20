
import { useState } from 'react'

function ItemForm({ onSubmit, initialData = null, submitLabel = '등록하기' }) {
  const [title, setTitle] = useState(initialData?.title || '')
  const [description, setDescription] = useState(initialData?.description || '')
  const [category, setCategory] = useState(initialData?.category || 'Frontend')
  const [status, setStatus] = useState(initialData?.status || 'todo')
  const [priority, setPriority] = useState(initialData?.priority || 'medium')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!title.trim()) {
      setError('미션 제목을 입력해 주세요.')
      return
    }

    setSubmitting(true)

    try {
      const { error } = await onSubmit({
        title: title.trim(),
        description: description.trim(),
        category,
        status,
        priority,
      })

      if (error) {
        throw error
      }
    } catch (err) {
      setError(err.message || '미션 저장에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="title">미션 제목 *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="예: React Hooks 학습"
          required
        />
      </div>

      <div>
        <label htmlFor="description">상세 설명</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="미션에 대한 설명을 입력하세요."
          rows={4}
        />
      </div>

      <div>
        <label htmlFor="category">카테고리</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Database">Database</option>
          <option value="DevOps">DevOps</option>
          <option value="기타">기타</option>
        </select>
      </div>

      <div>
        <label htmlFor="status">진행 상태</label>
        <select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="todo">할 일</option>
          <option value="in_progress">진행 중</option>
          <option value="done">완료</option>
        </select>
      </div>

      <div>
        <label htmlFor="priority">우선순위</label>
        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">낮음</option>
          <option value="medium">보통</option>
          <option value="high">높음</option>
        </select>
      </div>

      {error && <p role="alert" style={{ color: 'red' }}>{error}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? '저장 중...' : submitLabel}
      </button>
    </form>
  )
}

export default ItemForm
