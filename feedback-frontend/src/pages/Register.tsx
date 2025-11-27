import { useState } from 'react'
import { register } from '../api'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      await register(name, email, password)
      window.location.href = '/'
    } catch (e: any) {
      setError(e?.response?.data?.message ?? 'Registration failed')
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 360, margin: '64px auto', display: 'grid', gap: 12 }}>
      <h2>Register</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
      <button type="submit">Create account</button>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      <a href="/login">Already have an account</a>
    </form>
  )
}


