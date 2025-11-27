import { useEffect, useMemo, useState } from 'react'
import { api, fetchProducts, logout } from './api'

type Feedback = {
  id?: number
  product: string
  userName: string
  userEmail?: string
  rating: number
  comment?: string
  category?: string
  createdAt?: string
}

type Product = { id: number; name: string }

export function App() {
  const [items, setItems] = useState<Feedback[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [form, setForm] = useState<Feedback>({
    product: '',
    userName: '',
    userEmail: '',
    rating: 5,
    comment: '',
    category: '',
  })

  const [filters, setFilters] = useState<{ product?: string; category?: string }>({})

  const client = useMemo(() => api, [])
  const [products, setProducts] = useState<Product[]>([])

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const params: Record<string, string> = {}
      if (filters.product) params.product = filters.product
      if (filters.category) params.category = filters.category
      const { data } = await client.get<Feedback[]>('/feedback', { params })
      setItems(data)
    } catch (e: any) {
      setError(e?.message ?? 'Failed to load feedback')
    } finally {
      setLoading(false)
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      await client.post('/feedback', form)
      setForm({ product: '', userName: '', userEmail: '', rating: 5, comment: '', category: '' })
      await load()
    } catch (e: any) {
      setError(e?.response?.data?.message ?? e?.message ?? 'Failed to submit')
    }
  }

  useEffect(() => {
    load()
    fetchProducts().then(setProducts).catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.product, filters.category])

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: 24, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Dashboard</h1>
        <nav style={{ display: 'flex', gap: 12 }}>
          <a href="/">Home</a>
          <a href="/login">Login</a>
          <a href="/register">Register</a>
        </nav>
      </div>
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <form onSubmit={submit} style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
          <h2>Submit Feedback</h2>
          <div style={{ display: 'grid', gap: 12 }}>
            <select value={form.product} onChange={e => setForm({ ...form, product: e.target.value })} required>
              <option value="">Select product</option>
              {products.map(p => (
                <option key={p.id} value={p.name}>{p.name}</option>
              ))}
            </select>
            <input placeholder="Your name" value={form.userName} onChange={e => setForm({ ...form, userName: e.target.value })} required />
            <input placeholder="Your email (optional)" value={form.userEmail} onChange={e => setForm({ ...form, userEmail: e.target.value })} />
            <input type="number" min={1} max={5} placeholder="Rating (1-5)" value={form.rating} onChange={e => setForm({ ...form, rating: Number(e.target.value) })} required />
            <input placeholder="Category (e.g., Bug, UX, Feature)" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
            <textarea placeholder="Comment" value={form.comment} onChange={e => setForm({ ...form, comment: e.target.value })} />
            <button type="submit">Submit</button>
            {error && <p style={{ color: 'crimson' }}>{error}</p>}
          </div>
        </form>

        <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
          <h2>Filter</h2>
          <div style={{ display: 'flex', gap: 12 }}>
            <input placeholder="Product" value={filters.product ?? ''} onChange={e => setFilters({ ...filters, product: e.target.value || undefined })} />
            <input placeholder="Category" value={filters.category ?? ''} onChange={e => setFilters({ ...filters, category: e.target.value || undefined })} />
            <button onClick={() => setFilters({})}>Clear</button>
          </div>
          <div style={{ marginTop: 16 }}>
            {loading ? <p>Loading...</p> : (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}>
                {items.map(f => (
                  <li key={f.id} style={{ border: '1px solid #eee', padding: 12, borderRadius: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong>{f.product}</strong>
                      <span>Rating: {f.rating}/5</span>
                    </div>
                    <div style={{ color: '#666', fontSize: 13 }}>
                      {f.category ? `${f.category} · ` : ''}{f.userName}{f.createdAt ? ` · ${new Date(f.createdAt).toLocaleString()}` : ''}
                    </div>
                    {f.comment && <p style={{ marginTop: 8 }}>{f.comment}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
      <div style={{ marginTop: 16 }}>
        <button onClick={() => { logout(); alert('Logged out') }}>Logout</button>
      </div>
    </div>
  )
}


