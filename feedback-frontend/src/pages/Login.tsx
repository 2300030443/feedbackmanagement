import { useState } from 'react'
import { login } from '../api'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      await login(email, password)
      window.location.href = '/'
    } catch (e: any) {
      setError(e?.response?.data?.message ?? 'Login failed')
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 360, margin: '64px auto', display: 'grid', gap: 12 }}>
      <h2>Login</h2>
      <input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
      <button type="submit">Login</button>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      <a href="/register">Create an account</a>
    </form>
  )
}


