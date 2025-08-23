import { useState, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import Register from './components/Register'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const [isLogin, setIsLogin] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    setIsAuthenticated(!!token)
  }, [])

  if (!isAuthenticated) {
    return (
      <>
        <Toaster position="top-center" />
        {isLogin ? (
          <Login onSwitchToRegister={() => setIsLogin(false)} />
        ) : (
          <Register onSwitchToLogin={() => setIsLogin(true)} />
        )}
      </>
    )
  }

  return (
    <>
      <Toaster position="top-center" />
      <Dashboard />
    </>
  )
}

export default App
