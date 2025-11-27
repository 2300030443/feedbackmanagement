import axios from 'axios'

export const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080'

export const api = axios.create({ baseURL: `${API_BASE}/api` })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers = config.headers ?? {}
    config.headers['Authorization'] = `Bearer ${token}`
  }
  return config
})

export type Product = { id: number; name: string; description?: string }
export type AuthResponse = { token: string; name: string; email: string }

export async function fetchProducts(): Promise<Product[]> {
  const { data } = await api.get('/products')
  return data
}

export async function login(email: string, password: string) {
  const { data } = await api.post<AuthResponse>('/auth/login', { email, password })
  localStorage.setItem('token', data.token)
  localStorage.setItem('user', JSON.stringify({ name: data.name, email: data.email }))
  return data
}

export async function register(name: string, email: string, password: string) {
  const { data } = await api.post<AuthResponse>('/auth/register', { name, email, password })
  localStorage.setItem('token', data.token)
  localStorage.setItem('user', JSON.stringify({ name: data.name, email: data.email }))
  return data
}

export function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}


