import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Agenda({ session }) {
  const [itens, setItens] = useState([])
  const [loading, setLoading] = useState(true)

  async function carregar() {
    setLoading(true)
    const { data, error } = await supabase
      .from('medicamentos')
      .select('*')
      .order('horario_previsto', { ascending: true })
    if (!error) setItens(data || [])
    setLoading(false)
  }

  useEffect(() => { carregar() }, [])

  async function alternarTomado(item) {
    const novo = !item.tomado_hoje
    await supabase.from('medicamentos').update({ tomado_hoje: novo }).eq('id', item.id)
    setItens(prev => prev.map(i => i.id === item.id ? { ...i, tomado_hoje: novo } : i))
  }

  async function remover(item) {
    if (!confirm('Excluir este remédio?')) return
    await supabase.from('medicamentos').delete().eq('id', item.id)
    setItens(prev => prev.filter(i => i.id !== item.id))
  }

  async function sair() {
    await supabase.auth.signOut()
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b p-4 flex justify-between items-center">
        <div>
          <h1 className="text-lg font-bold text-blue-700">MedHora</h1>
          <p className="text-xs text-slate-500">{session.user.email}</p>
        </div>
        <button onClick={sair} className="text-sm text-slate-600 underline">Sair</button>
      </header>

      <main className="flex-1 p-4 space-y-3 overflow-y-auto">
        <h2 className="font-semibold text-slate-700">Doses de hoje</h2>
        {loading && <p className="text-slate-500">Carregando…</p>}
        {!loading && itens.length === 0 && (
          <p className="text-slate-500">Nenhum remédio cadastrado ainda.</p>
        )}
        {itens.map(item => (
          <div key={item.id} className="bg-white rounded-lg p-4 shadow-sm flex items-center justify-between">
            <div>
              <p className="font-semibold">{item.nome_remedio}</p>
              <p className="text-sm text-slate-500">{item.dosagem} • {item.horario_previsto}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => alternarTomado(item)}
                className={'text-xs px-3 py-1 rounded ' + (item.tomado_hoje ? 'bg-green-600 text-white' : 'bg-slate-200 text-slate-700')}>
                {item.tomado_hoje ? 'Tomei' : 'Tomei'}
              </button>
              <button onClick={() => remover(item)} className="text-red-500 text-xs">Excluir</button>
            </div>
          </div>
        ))}
      </main>

      <div className="p-4 bg-white border-t flex justify-center">
        <Link to="/novo" className="bg-blue-600 text-white w-full max-w-sm p-3 rounded font-semibold text-center">
          + Novo Remédio
        </Link>
      </div>
    </div>
  )
}
