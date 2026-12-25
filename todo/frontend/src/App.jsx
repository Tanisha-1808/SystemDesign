import { useEffect, useState } from 'react'
import { createTodo, deleteTodo, getTodos, updateTodo } from './api.js'

const EMPTY = { title: '', description: '' }

export default function App() {
  const [todos, setTodos] = useState([])
  const [form, setForm] = useState(EMPTY)
  const [editingId, setEditingId] = useState(null)
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function load() {
    try {
      setTodos(await getTodos())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  // Runs a change, then reloads the list from the server
  async function run(action) {
    setBusy(true)
    setError('')
    try {
      await action()
      await load()
      return true
    } catch (e) {
      setError(e.message)
      return false
    } finally {
      setBusy(false)
    }
  }

  function reset() {
    setForm(EMPTY)
    setEditingId(null)
  }

  async function submit(event) {
    event.preventDefault()
    const title = form.title.trim()
    if (!title) return
    const data = { title, description: form.description.trim() }
    const current = todos.find((t) => t.id === editingId)
    const ok = await run(() =>
      current ? updateTodo({ ...current, ...data }) : createTodo({ ...data, completed: false }),
    )
    if (ok) reset()
  }

  function edit(todo) {
    setEditingId(todo.id)
    setForm({ title: todo.title, description: todo.description ?? '' })
  }

  async function remove(id) {
    const ok = await run(() => deleteTodo(id))
    if (ok && id === editingId) reset()
  }

  const visible = todos.filter(
    (t) => filter === 'all' || (filter === 'done' ? t.completed : !t.completed),
  )

  return (
    <main>
      <h1>Todo</h1>

      <form onSubmit={submit}>
        <input
          aria-label="Title"
          placeholder="What needs doing?"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          aria-label="Description"
          placeholder="Description (optional)"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <div className="row">
          <button type="submit" disabled={busy}>
            {editingId === null ? 'Add' : 'Save'}
          </button>
          {editingId !== null && (
            <button type="button" className="plain" onClick={reset}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {error && <p className="error" role="alert">{error}</p>}

      <nav className="row">
        {['all', 'open', 'done'].map((f) => (
          <button key={f} className={filter === f ? '' : 'plain'} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </nav>

      {loading ? (
        <p>Loading…</p>
      ) : visible.length === 0 ? (
        <p>No todos to show.</p>
      ) : (
        <ul>
          {visible.map((todo) => (
            <li key={todo.id} className={todo.completed ? 'done' : ''}>
              <input
                type="checkbox"
                aria-label={`Mark "${todo.title}" complete`}
                checked={!!todo.completed}
                disabled={busy}
                onChange={() => run(() => updateTodo({ ...todo, completed: !todo.completed }))}
              />
              <div>
                <strong>{todo.title}</strong>
                {todo.description && <p>{todo.description}</p>}
              </div>
              <button className="plain" onClick={() => edit(todo)}>Edit</button>
              <button className="plain" disabled={busy} onClick={() => remove(todo.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
