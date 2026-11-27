import { useEffect, useState } from 'react'
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import Login from './pages/Login'
import Agenda from './pages/Agenda'
import NovoRemedio from './pages/NovoRemedio'

export default function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  if (loading) return <div className="p-6 text-slate-500">Carregando…</div>

  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={session ? <Navigate to="/" /> : <Login />} />
        <Route path="/" element={session ? <Agenda session={session} /> : <Navigate to="/login" />} />
        <Route path="/novo" element={session ? <NovoRemedio session={session} /> : <Navigate to="/login" />} />
      </Routes>
    </HashRouter>
  )
}
