import React, { useEffect } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  ShieldAlert,
} from 'lucide-react';
import { appConfig } from '../config/appConfig';
import { curriculumDays } from '../data/curriculum';
import type { EaseRating, LocalProgressState } from '../types/curriculum';
import { BreathingPacer } from './BreathingPacer';
import { PelvicFloorDiagram } from './PelvicFloorDiagram';

interface LessonDetailViewProps {
  day: number;
  progress: LocalProgressState;
  editorMode: boolean;
  onBack: () => void;
  onMarkVisited: (day: number) => void;
  onToggleComplete: (day: number) => void;
  onToggleChecklistItem: (day: number, index: number) => void;
  onSetEaseRating: (day: number, rating: EaseRating | null) => void;
  onNavigateDay: (day: number) => void;
  onOpenSafety: () => void;
  onFinishDay21: () => void;
}

const easeOptions: { value: EaseRating; label: string }[] = [
  { value: 'tranquilo', label: 'Tranquilo' },
  { value: 'moderado', label: 'Moderado' },
  { value: 'desafiador', label: 'Desafiador' },
];

export const LessonDetailView: React.FC<LessonDetailViewProps> = ({
  day,
  progress,
  editorMode,
  onBack,
  onMarkVisited,
  onToggleComplete,
  onToggleChecklistItem,
  onSetEaseRating,
  onNavigateDay,
  onOpenSafety,
  onFinishDay21,
}) => {
  const lesson = curriculumDays.find((d) => d.day === day) ?? curriculumDays[0];
  const media = appConfig.lessonMedia[lesson.day];
  const hasVideo = Boolean(media?.videoUrl);
  const isCompleted = progress.completedDays.includes(lesson.day);
  const checkedIndices = progress.checkedItems[lesson.day] || [];
  const currentEase = progress.easeRatings[lesson.day] ?? null;

  useEffect(() => {
    onMarkVisited(lesson.day);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [lesson.day, onMarkVisited]);

  return (
    <article className="max-w-3xl mx-auto space-y-8">
      {/* Top Return & Day Context */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3 -ml-3 rounded-xl text-sm font-medium text-[#B9B3A8] hover:text-[#F0ECE5] inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-medium">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-[#3FA36C]">
              <CheckCircle2 className="w-4 h-4" />
              <span>Aula concluída</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[#8C867C]">
              <Circle className="w-4 h-4" />
              <span>Em andamento</span>
            </span>
          )}
        </div>
      </div>

      {/* Lesson Header */}
      <header className="space-y-3 border-b border-[#F0ECE5]/10 pb-6">
        <p className="text-xs sm:text-sm text-[#C9A84C] font-medium tabular-nums">
          Semana {lesson.week} · Dia {lesson.day} de 21 · {lesson.category} · {lesson.readingDurationLabel}
          {hasVideo && media?.videoDurationLabel ? ` · Vídeo ${media.videoDurationLabel}` : ''}
        </p>

        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#F0ECE5] text-balance">
          {lesson.title}
        </h1>

        <div className="rounded-xl bg-[#181818] border border-[#F0ECE5]/10 p-4 mt-2">
          <p className="text-xs font-medium text-[#8C867C]">Objetivo de aprendizagem</p>
          <p className="text-sm sm:text-base text-[#F0ECE5] mt-1 leading-relaxed">
            {lesson.objective}
          </p>
        </div>
      </header>

      {/* Optional Video Slot (Real player ONLY when real URL exists; Editor notice ONLY in editorMode) */}
      {hasVideo ? (
        <section aria-label="Videoaula" className="space-y-3">
          <div className="rounded-2xl overflow-hidden bg-[#181818] border border-[#F0ECE5]/10">
            <video
              controls
              preload="metadata"
              poster={media.posterUrl || undefined}
              className="w-full aspect-video bg-black"
            >
              <source src={media.videoUrl} />
              {media.captionsUrl && (
                <track
                  kind="captions"
                  src={media.captionsUrl}
                  srcLang="pt-BR"
                  label="Português (Brasil)"
                  default
                />
              )}
              Seu navegador não suporta a reprodução de vídeo incorporado. Utilize o conteúdo escrito abaixo.
            </video>
          </div>
          {media.hasPracticalDemonstration && !media.reviewedForRelease && (
            <p className="text-xs text-[#C9A84C]">
              Demonstração prática aguardando registro de revisão por profissional qualificado.
            </p>
          )}
        </section>
      ) : (
        editorMode && (
          <aside
            aria-label="Aviso de configuração do editor"
            className="rounded-2xl bg-[#1D1910] border border-[#C9A84C]/45 p-5 space-y-2"
          >
            <div className="flex items-center gap-2 text-[#C9A84C] text-sm font-semibold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>[INSERIR VIDEOAULA AUTORIZADA]</span>
            </div>
            <p className="text-xs sm:text-sm text-[#F0ECE5]/90 leading-relaxed">
              Status de revisão para publicação:{' '}
              <strong>
                {media?.reviewedForRelease
                  ? 'Revisado'
                  : media?.hasPracticalDemonstration
                    ? 'Pendente — demonstração prática exige revisão qualificada antes da liberação'
                    : 'Pendente de revisão editorial'}
              </strong>
              .
            </p>
            {media?.reviewNote && (
              <p className="text-xs text-[#B9B3A8]">Nota editorial: {media.reviewNote}</p>
            )}
          </aside>
        )
      )}

      {/* Day 2 Optional Anatomical Diagram */}
      {lesson.showAnatomicalDiagram && <PelvicFloorDiagram />}

      {/* Written Lesson Content */}
      <section aria-label="Conteúdo escrito da aula" className="space-y-6">
        {lesson.sections.map((section) => (
          <div key={section.heading} className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-[#F0ECE5]">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, pIdx) => (
              <p
                key={pIdx}
                className="text-base sm:text-[17px] text-[#F0ECE5]/90 leading-[1.7] max-w-[68ch]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        ))}
      </section>

      {/* Practical Educational Activity */}
      <section
        aria-label="Atividade educativa"
        className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/12 p-5 sm:p-6 space-y-4"
      >
        <div>
          <p className="text-xs font-medium text-[#C9A84C]">Atividade educativa do dia</p>
          <h2 className="font-display text-xl text-[#F0ECE5] mt-1">{lesson.activity.title}</h2>
          <p className="text-sm sm:text-base text-[#B9B3A8] mt-1.5 leading-relaxed">
            {lesson.activity.description}
          </p>
        </div>

        <ol className="space-y-3">
          {lesson.activity.steps.map((step, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#F0ECE5]/90 leading-relaxed">
              <span className="w-6 h-6 rounded-full bg-[#0B0B0B] border border-[#F0ECE5]/15 text-[#C9A84C] text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                {idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        {lesson.activity.type === 'breathing' && (
          <div className="pt-2">
            <BreathingPacer />
          </div>
        )}

        {lesson.activity.cautionNote && (
          <div className="rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/10 p-4 flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#B9B3A8] leading-relaxed">
              {lesson.activity.cautionNote}
            </p>
          </div>
        )}
      </section>

      {/* Interactive Checklist */}
      <section aria-label="Checklist da aula" className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-xl text-[#F0ECE5]">Checklist de compreensão</h2>
          <span className="text-xs text-[#8C867C] tabular-nums">
            {checkedIndices.length} de {lesson.checklist.length} marcados
          </span>
        </div>

        <div className="space-y-2">
          {lesson.checklist.map((item, idx) => {
            const isChecked = checkedIndices.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => onToggleChecklistItem(lesson.day, idx)}
                className={`w-full min-h-[48px] p-3.5 rounded-xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                  isChecked
                    ? 'bg-[#121D17] border-[#3FA36C]/45 text-[#F0ECE5]'
                    : 'bg-[#0B0B0B] border-[#F0ECE5]/10 text-[#B9B3A8] hover:border-[#F0ECE5]/25'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                    isChecked
                      ? 'bg-[#3FA36C] border-[#3FA36C] text-[#0B0B0B]'
                      : 'border-[#8C867C] bg-transparent'
                  }`}
                >
                  {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                </span>
                <span className="text-sm sm:text-base leading-relaxed">{item}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Optional Self-Reported Ease */}
      <section aria-label="Percepção de facilidade" className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6 space-y-3">
        <div>
          <h2 className="text-base font-semibold text-[#F0ECE5]">
            Como foi acompanhar este conteúdo? (opcional)
          </h2>
          <p className="text-xs sm:text-sm text-[#8C867C] mt-0.5">
            Ajuda você a lembrar na aba Progresso quais aulas foram mais leves ou pediram mais atenção.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {easeOptions.map((option) => {
            const selected = currentEase === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={selected}
                onClick={() => onSetEaseRating(lesson.day, selected ? null : option.value)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#C9A84C]/18 border-[#C9A84C] text-[#F0ECE5]'
                    : 'bg-[#0B0B0B] border-[#F0ECE5]/12 text-[#B9B3A8] hover:text-[#F0ECE5]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Completion & Next Day Actions */}
      <section className="pt-2 border-t border-[#F0ECE5]/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onToggleComplete(lesson.day)}
          className={`min-h-[48px] px-6 py-3 rounded-xl font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            isCompleted
              ? 'bg-[#3FA36C]/20 border border-[#3FA36C]/60 text-[#F0ECE5] hover:bg-[#3FA36C]/30'
              : 'bg-[#C9A84C] text-[#0B0B0B] hover:bg-[#d8b85e]'
          }`}
        >
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{isCompleted ? 'Concluído (tocar para desmarcar)' : 'Marcar como concluído'}</span>
        </button>

        {lesson.day < 21 ? (
          <button
            type="button"
            onClick={() => onNavigateDay(lesson.day + 1)}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#181818] border border-[#F0ECE5]/15 text-[#F0ECE5] font-medium text-sm sm:text-base inline-flex items-center justify-center gap-2 hover:bg-[#222222] transition-colors cursor-pointer"
          >
            <span>Continuar para o próximo dia</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onFinishDay21}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#181818] border border-[#F0ECE5]/15 text-[#F0ECE5] font-medium text-sm sm:text-base inline-flex items-center justify-center gap-2 hover:bg-[#222222] transition-colors cursor-pointer"
          >
            <span>Ver resumo do progresso</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        )}
      </section>

      {/* Concise link to Safety */}
      <div className="text-center sm:text-left">
        <button
          type="button"
          onClick={onOpenSafety}
          className="text-xs sm:text-sm text-[#8C867C] hover:text-[#C9A84C] underline-offset-4 hover:underline min-h-[44px] inline-flex items-center cursor-pointer"
        >
          Consultar orientações de segurança e sinais de alerta
        </button>
      </div>
    </article>
  );
};
