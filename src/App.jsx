import { useState } from 'react'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'
import './App.css'

function App() {
  const [page, setPage] = useState('dashboard')
  
  return (
    <Layout current={page} onNavigate={setPage}>
      {page === "dashboard" ? <Dashboard /> : <Clients />}
    </Layout>
  )
}

export default App
