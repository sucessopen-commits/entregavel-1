import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  CalendarPlus,
  CheckCircle2,
  Database,
  RotateCcw,
} from 'lucide-react';
import { appConfig } from '../config/appConfig';
import { curriculumDays } from '../data/curriculum';
import type { LocalProgressState } from '../types/curriculum';
import {
  DISCREET_NOTIFICATION_TEXT,
  downloadCalendarReminder,
  isBrowserNotificationSupported,
  requestNotificationPermissionExplicitly,
  showDiscreetNotification,
} from '../utils/calendarReminder';

interface ProgressViewProps {
  progress: LocalProgressState;
  onOpenLesson: (day: number) => void;
  onToggleComplete: (day: number) => void;
  onSetPreferredTime: (time: string) => void;
  onSetBrowserNotifications: (enabled: boolean) => void;
  onResetProgress: () => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  progress,
  onOpenLesson,
  onToggleComplete,
  onSetPreferredTime,
  onSetBrowserNotifications,
  onResetProgress,
}) => {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [notificationFeedback, setNotificationFeedback] = useState<string | null>(null);
  const [calendarFeedback, setCalendarFeedback] = useState<string | null>(null);

  const completedCount = progress.completedDays.length;
  const lastVisitedLesson = progress.lastVisitedDay
    ? curriculumDays.find((d) => d.day === progress.lastVisitedDay) ?? null
    : null;

  const weekStats = ([1, 2, 3] as const).map((weekNum) => {
    const days = curriculumDays.filter((d) => d.week === weekNum);
    const done = days.filter((d) => progress.completedDays.includes(d.day)).length;
    return {
      week: weekNum,
      label: `Semana ${weekNum}`,
      done,
      total: days.length,
      pct: Math.round((done / days.length) * 100),
    };
  });

  const easeCounts = Object.values(progress.easeRatings).reduce(
    (acc, val) => {
      acc[val] += 1;
      return acc;
    },
    { tranquilo: 0, moderado: 0, desafiador: 0 }
  );
  const totalEaseResponses =
    easeCounts.tranquilo + easeCounts.moderado + easeCounts.desafiador;

  const handleEnableNotifications = async () => {
    setNotificationFeedback(null);

    if (progress.browserNotificationsEnabled) {
      onSetBrowserNotifications(false);
      setNotificationFeedback('Lembrete no navegador desativado.');
      return;
    }

    if (!isBrowserNotificationSupported()) {
      setNotificationFeedback(
        'Este navegador não oferece suporte a notificações locais. Use o lembrete de calendário (.ics) abaixo.'
      );
      return;
    }

    const permission = await requestNotificationPermissionExplicitly();
    if (permission === 'granted') {
      onSetBrowserNotifications(true);
      showDiscreetNotification(appConfig.productName);
      setNotificationFeedback(
        `Ativado para ${progress.preferredReminderTime} enquanto o aplicativo estiver aberto neste navegador.`
      );
    } else if (permission === 'denied') {
      onSetBrowserNotifications(false);
      setNotificationFeedback(
        'A permissão de notificação foi bloqueada no navegador. Você pode baixar o arquivo de calendário (.ics) abaixo.'
      );
    } else {
      setNotificationFeedback('Permissão não concedida no momento.');
    }
  };

  const handleDownloadCalendar = () => {
    downloadCalendarReminder(progress.preferredReminderTime, appConfig.productName);
    setCalendarFeedback(
      `Arquivo de calendário (.ics) baixado para as ${progress.preferredReminderTime} com o texto discreto: "${DISCREET_NOTIFICATION_TEXT}"`
    );
  };

  const encouragingMessage = (() => {
    if (completedCount === 0) {
      return 'Você pode começar no dia em que se sentir pronto. Cada leitura leva poucos minutos.';
    }
    if (completedCount < 7) {
      return 'Bom começo. Retomar depois de uma pausa faz parte do processo — sem cobrança por dias pulados.';
    }
    if (completedCount < 14) {
      return 'Você já percorreu uma boa parte do roteiro. Mantenha um ritmo confortável para a sua semana.';
    }
    if (completedCount < 21) {
      return 'Reta final do roteiro inicial. Releia qualquer tema quando precisar, sem pressa.';
    }
    return 'Você concluiu os 21 dias do roteiro educativo. Use a aba Materiais e a biblioteca sempre que quiser revisar.';
  })();

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-sm text-[#C9A84C] font-medium">Acompanhamento pessoal</p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#F0ECE5]">
          Progresso e rotina
        </h1>
        <p className="text-base text-[#B9B3A8] max-w-2xl leading-relaxed">
          {encouragingMessage}
        </p>
      </div>

      {/* Real Completion Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5">
          <p className="text-xs text-[#8C867C]">Aulas concluídas</p>
          <p className="text-2xl font-semibold text-[#F0ECE5] mt-1 tabular-nums">
            {completedCount} de 21
          </p>
          <p className="text-xs text-[#B9B3A8] mt-1 tabular-nums">
            {Math.round((completedCount / 21) * 100)}% do roteiro concluído
          </p>
        </div>

        <div className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5">
          <p className="text-xs text-[#8C867C]">Dias de estudo concluídos</p>
          <p className="text-2xl font-semibold text-[#F0ECE5] mt-1 tabular-nums">
            {completedCount} {completedCount === 1 ? 'dia' : 'dias'}
          </p>
          <p className="text-xs text-[#B9B3A8] mt-1">
            Sequência sugerida, sem penalidade por pausas.
          </p>
        </div>

        <div className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[#8C867C]">Última aula visitada</p>
            <p className="text-base font-semibold text-[#F0ECE5] mt-1 leading-snug">
              {lastVisitedLesson
                ? `Dia ${lastVisitedLesson.day}: ${lastVisitedLesson.title}`
                : 'Nenhuma aula aberta ainda'}
            </p>
          </div>
          {lastVisitedLesson ? (
            <button
              type="button"
              onClick={() => onOpenLesson(lastVisitedLesson.day)}
              className="mt-2 text-sm font-medium text-[#C9A84C] hover:underline inline-flex items-center gap-1 self-start min-h-[44px] cursor-pointer"
            >
              <span>Retomar aula</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onOpenLesson(1)}
              className="mt-2 text-sm font-medium text-[#C9A84C] hover:underline inline-flex items-center gap-1 self-start min-h-[44px] cursor-pointer"
            >
              <span>Abrir Dia 1</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </section>

      {/* Weekly Completion Bar Chart & Ease Reflection */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="font-display text-xl text-[#F0ECE5]">Conclusão por semana</h2>
            <p className="text-xs sm:text-sm text-[#8C867C] mt-0.5">
              Visão objetiva do seu avanço nas três semanas de conteúdo.
            </p>
          </div>

          <div className="space-y-4">
            {weekStats.map((stat) => (
              <div key={stat.week} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#F0ECE5]">{stat.label}</span>
                  <span className="text-[#B9B3A8] tabular-nums">
                    {stat.done} de {stat.total} ({stat.pct}%)
                  </span>
                </div>
                <div className="h-3 rounded-full bg-[#0B0B0B] border border-[#F0ECE5]/8 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#3FA36C] transition-all duration-300"
                    style={{ width: `${stat.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="font-display text-xl text-[#F0ECE5]">
              Facilidade ao acompanhar as aulas
            </h2>
            <p className="text-xs sm:text-sm text-[#8C867C] mt-0.5">
              Resumo opcional baseado apenas nas suas marcações dentro das aulas.
            </p>
          </div>

          {totalEaseResponses === 0 ? (
            <p className="text-sm text-[#B9B3A8] py-4">
              Você ainda não registrou nenhuma percepção de facilidade. Se quiser, escolha uma opção ao final de qualquer aula.
            </p>
          ) : (
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/8 p-3.5 text-center">
                <p className="text-xl font-semibold text-[#F0ECE5] tabular-nums">
                  {easeCounts.tranquilo}
                </p>
                <p className="text-xs text-[#B9B3A8] mt-1">Tranquilo</p>
              </div>
              <div className="rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/8 p-3.5 text-center">
                <p className="text-xl font-semibold text-[#F0ECE5] tabular-nums">
                  {easeCounts.moderado}
                </p>
                <p className="text-xs text-[#B9B3A8] mt-1">Moderado</p>
              </div>
              <div className="rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/8 p-3.5 text-center">
                <p className="text-xl font-semibold text-[#F0ECE5] tabular-nums">
                  {easeCounts.desafiador}
                </p>
                <p className="text-xs text-[#B9B3A8] mt-1">Desafiador</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Responsive 21-Day Calendar */}
      <section className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl text-[#F0ECE5]">Calendário de 21 dias</h2>
            <p className="text-xs sm:text-sm text-[#8C867C] mt-0.5">
              Toque em um dia para abrir a aula ou use o botão de conclusão para marcar ou desmarcar.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#B9B3A8]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#3FA36C]" />
              <span>Concluído</span>
            </span>
            <span>Pendente</span>
          </div>
        </div>

        <div className="space-y-5">
          {([1, 2, 3] as const).map((weekNum) => {
            const days = curriculumDays.filter((d) => d.week === weekNum);
            return (
              <div key={weekNum} className="space-y-2.5">
                <p className="text-xs font-semibold text-[#C9A84C]">Semana {weekNum}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
                  {days.map((d) => {
                    const done = progress.completedDays.includes(d.day);
                    return (
                      <div
                        key={d.day}
                        className={`rounded-xl border p-2.5 flex flex-col justify-between gap-2 min-h-[92px] transition-colors ${
                          done
                            ? 'bg-[#121D17] border-[#3FA36C]/45'
                            : 'bg-[#0B0B0B] border-[#F0ECE5]/10'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onOpenLesson(d.day)}
                          className="text-left focus-visible:outline-2 rounded cursor-pointer"
                        >
                          <span className="text-xs font-semibold text-[#F0ECE5] tabular-nums block">
                            Dia {d.day}
                          </span>
                          <span className="text-[11px] text-[#B9B3A8] line-clamp-2 mt-0.5 leading-snug">
                            {d.title}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleComplete(d.day)}
                          aria-pressed={done}
                          aria-label={
                            done
                              ? `Desmarcar Dia ${d.day} como concluído`
                              : `Marcar Dia ${d.day} como concluído`
                          }
                          className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-medium inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                            done
                              ? 'bg-[#3FA36C]/20 text-[#3FA36C] hover:bg-[#3FA36C]/30'
                              : 'bg-[#181818] text-[#8C867C] hover:text-[#F0ECE5]'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>{done ? 'Concluído' : 'Marcar'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reminders Section (Honest Browser Notifications + .ics Calendar Alternative) */}
      <section className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="font-display text-xl text-[#F0ECE5]">Lembretes discretos</h2>
          <p className="text-sm text-[#B9B3A8] mt-1 leading-relaxed">
            Escolha um horário preferido de estudo. Os avisos usam apenas texto discreto:{' '}
            <span className="text-[#F0ECE5]">“{DISCREET_NOTIFICATION_TEXT}”</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end gap-4">
          <div>
            <label
              htmlFor="preferred-reminder-time"
              className="block text-xs font-medium text-[#B9B3A8] mb-2"
            >
              Horário preferido
            </label>
            <input
              id="preferred-reminder-time"
              type="time"
              value={progress.preferredReminderTime}
              onChange={(e) => onSetPreferredTime(e.target.value)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/15 text-base text-[#F0ECE5] tabular-nums"
            />
          </div>

          <button
            type="button"
            onClick={handleEnableNotifications}
            className={`min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-medium inline-flex items-center gap-2 border transition-colors cursor-pointer ${
              progress.browserNotificationsEnabled
                ? 'bg-[#3FA36C]/20 border-[#3FA36C]/50 text-[#F0ECE5]'
                : 'bg-[#0B0B0B] border-[#F0ECE5]/15 text-[#F0ECE5] hover:border-[#C9A84C]'
            }`}
          >
            <Bell className="w-4 h-4 shrink-0" />
            <span>
              {progress.browserNotificationsEnabled
                ? 'Desativar aviso no navegador'
                : 'Ativar aviso no navegador'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleDownloadCalendar}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#C9A84C] text-[#0B0B0B] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#d8b85e] transition-colors cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4 shrink-0" />
            <span>Baixar lembrete para calendário (.ics)</span>
          </button>
        </div>

        {notificationFeedback && (
          <p className="text-xs sm:text-sm text-[#C9A84C]">{notificationFeedback}</p>
        )}
        {calendarFeedback && (
          <p className="text-xs sm:text-sm text-[#3FA36C]">{calendarFeedback}</p>
        )}

        <p className="text-xs text-[#8C867C] leading-relaxed">
          Transparência técnica: avisos do navegador funcionam apenas enquanto este site permanecer aberto em uma aba. Para receber lembretes com o aplicativo fechado, use o botão “Baixar lembrete para calendário (.ics)” no seu celular ou computador.
        </p>
      </section>

      {/* Data, Privacy & Reset Progress */}
      <section className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Database className="w-5 h-5 text-[#C9A84C] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-[#F0ECE5]">
              Dados salvos apenas neste aparelho
            </h2>
            <p className="text-sm text-[#B9B3A8] leading-relaxed">
              Seu histórico de conclusão fica guardado localmente neste navegador. Se os dados de navegação forem apagados ou se você trocar de aparelho, esse progresso não será mantido automaticamente. Não coletamos nomes, histórico de saúde nem relatos íntimos.
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-[#F0ECE5]/8 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#8C867C]">
            Deseja recomeçar a contagem do zero?
          </span>

          {!confirmResetOpen ? (
            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/15 text-sm font-medium text-[#F0ECE5] hover:border-red-400/50 hover:text-red-200 inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Zerar progresso</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#F0ECE5] mr-1">Confirmar limpeza local?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmResetOpen(false);
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-500 transition-colors cursor-pointer"
              >
                Sim, zerar tudo
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/15 text-sm text-[#F0ECE5] hover:bg-[#222222] transition-colors cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
