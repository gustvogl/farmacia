import { LocalNotifications } from '@capacitor/local-notifications'
import { Capacitor } from '@capacitor/core'

export async function agendarAlarme(medicamento) {
  if (!Capacitor.isNativePlatform()) {
    console.log('[notificacao] ambiente web, agendamento ignorado')
    return
  }

  const permissao = await LocalNotifications.requestPermissions()
  if (permissao.display !== 'granted') {
    throw new Error('Permissão de notificação negada')
  }

  const [hora, minuto] = medicamento.horario_previsto.split(':').map(Number)

  await LocalNotifications.schedule({
    notifications: [
      {
        id: Math.floor(Math.random() * 1000000),
        title: 'Hora do remédio',
        body: medicamento.nome_remedio + ' — ' + medicamento.dosagem,
        schedule: {
          on: { hour: hora, minute: minuto },
          repeats: true,
          allowWhileIdle: true,
        },
        extra: { medicamentoId: medicamento.id },
      },
    ],
  })
}
