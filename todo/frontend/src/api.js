// Change this file if your controller uses different paths or field names.
// Assumed todo shape: { id, title, description, completed }
const BASE = '/api/todos'

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new Error(body?.message || body?.detail || `Request failed (${res.status})`)
  }
  const text = await res.text()
  return text ? JSON.parse(text) : null
}

export const getTodos = async () => {
  const data = await request(BASE)
  // Works with a plain list or a Spring Data Page
  return Array.isArray(data) ? data : (data?.content ?? [])
}

export const createTodo = (todo) =>
  request(BASE, { method: 'POST', body: JSON.stringify(todo) })

export const updateTodo = (todo) =>
  request(`${BASE}/${todo.id}`, { method: 'PUT', body: JSON.stringify(todo) })

export const deleteTodo = (id) =>
  request(`${BASE}/${id}`, { method: 'DELETE' })
