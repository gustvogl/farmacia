import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [msg, setMsg] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function entrar() {
    setErro(''); setMsg(''); setCarregando(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha })
    setCarregando(false)
    if (error) setErro(error.message)
  }

  async function cadastrar() {
    setErro(''); setMsg(''); setCarregando(true)
    const { error } = await supabase.auth.signUp({ email, password: senha })
    setCarregando(false)
    if (error) setErro(error.message)
    else setMsg('Conta criada! Confirme o e-mail se necessário.')
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between p-6">
      <div className="pt-12 text-center">
        <h1 className="text-3xl font-bold text-blue-700">MedHora</h1>
        <p className="text-slate-600">Família</p>
      </div>

      <div className="space-y-3 max-w-sm w-full mx-auto">
        <input type="email" placeholder="E-mail" value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full p-3 rounded border border-slate-300" />
        <input type="password" placeholder="Senha" value={senha}
          onChange={e => setSenha(e.target.value)}
          className="w-full p-3 rounded border border-slate-300" />
        {erro && <p className="text-red-600 text-sm">{erro}</p>}
        {msg && <p className="text-green-600 text-sm">{msg}</p>}
      </div>

      <div className="max-w-sm w-full mx-auto space-y-2 pb-4">
        <button onClick={entrar} disabled={carregando}
          className="w-full bg-blue-600 text-white p-3 rounded font-semibold disabled:opacity-50">
          Entrar
        </button>
        <button onClick={cadastrar} disabled={carregando}
          className="w-full bg-white border border-blue-600 text-blue-700 p-3 rounded font-semibold disabled:opacity-50">
          Criar conta
        </button>
      </div>
    </div>
  )
}
