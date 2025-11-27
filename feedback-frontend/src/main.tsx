import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './App'
import Login from './pages/Login'
import Register from './pages/Register'

function Router() {
  const path = window.location.pathname
  const token = localStorage.getItem('token')
  if (!token) {
    if (path.startsWith('/register')) return <Register />
    return <Login />
  }
  if (token && (path.startsWith('/login') || path.startsWith('/register'))) {
    window.history.replaceState(null, '', '/')
  }
  return <App />
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Router />
  </React.StrictMode>
)


