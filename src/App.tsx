import { useEffect, useState } from 'react'
import Login from './Login'
import Dashboard from './Dashboard'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const auth = localStorage.getItem('auth')
    setIsAuthenticated(auth === 'true')
  }, [])

  if (!isAuthenticated) {
    return <Login />
  }

  return <Dashboard />
}

export default App
