import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { agendarAlarme } from '../lib/notificacoes'

export default function NovoRemedio({ session }) {
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [dosagem, setDosagem] = useState('')
  const [horario, setHorario] = useState('08:00')
  const [erro, setErro] = useState('')
  const [ok, setOk] = useState('')
  const [salvando, setSalvando] = useState(false)

  async function salvar() {
    setErro(''); setOk(''); setSalvando(true)

    const { data, error } = await supabase
      .from('medicamentos')
      .insert({
        user_id: session.user.id,
        nome_remedio: nome,
        dosagem,
        horario_previsto: horario,
      })
      .select()
      .single()

    if (error) {
      setErro(error.message)
      setSalvando(false)
      return
    }

    try {
      await agendarAlarme(data)
      setOk('Remédio salvo e alarme agendado!')
    } catch {
      setOk('Remédio salvo (notificação não pôde ser agendada).')
    }
    setSalvando(false)
    setTimeout(() => navigate('/'), 1200)
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b p-4">
        <button onClick={() => navigate('/')} className="text-sm text-slate-600">← Voltar</button>
        <h1 className="text-lg font-bold text-blue-700 mt-1">Novo Remédio</h1>
      </header>

      <div className="flex-1 p-4 space-y-3">
        <input placeholder="Nome do remédio" value={nome}
          onChange={e => setNome(e.target.value)}
          className="w-full p-3 rounded border border-slate-300" />
        <input placeholder="Dosagem (ex: 50mg)" value={dosagem}
          onChange={e => setDosagem(e.target.value)}
          className="w-full p-3 rounded border border-slate-300" />
        <input type="time" value={horario}
          onChange={e => setHorario(e.target.value)}
          className="w-full p-3 rounded border border-slate-300" />
        {erro && <p className="text-red-600 text-sm">{erro}</p>}
        {ok && <p className="text-green-600 text-sm">{ok}</p>}
      </div>

      <div className="p-4 bg-white border-t">
        <button onClick={salvar} disabled={salvando}
          className="w-full bg-blue-600 text-white p-3 rounded font-semibold disabled:opacity-50">
          {salvando ? 'Salvando…' : 'Salvar e agendar alarme'}
        </button>
      </div>
    </div>
  )
}
