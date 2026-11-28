import React from 'react';
import { ArrowRight, BookOpen, Compass, Layers, ShieldAlert, Wind } from 'lucide-react';
import { curriculumDays } from '../data/curriculum';
import type { LocalProgressState } from '../types/curriculum';

interface HomeViewProps {
  progress: LocalProgressState;
  currentLearningDay: number;
  nextRecommendedDay: number;
  onOpenLesson: (day: number) => void;
  onOpenOnboarding: () => void;
  onOpenMaterialsSection: (sectionId: 'alimentacao' | 'tranquilidade' | 'modo-noite' | 'continuidade') => void;
  onOpenSafety: () => void;
  onOpenPath: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  currentLearningDay,
  nextRecommendedDay,
  onOpenLesson,
  onOpenOnboarding,
  onOpenMaterialsSection,
  onOpenSafety,
  onOpenPath,
}) => {
  const completedCount = progress.completedDays.length;
  const hasAnyProgress = completedCount > 0 || progress.lastVisitedDay !== null;
  const resumeDay = progress.lastVisitedDay ?? nextRecommendedDay;
  const resumeLesson = curriculumDays.find((d) => d.day === resumeDay) ?? curriculumDays[0];
  const recommendedLesson = curriculumDays.find((d) => d.day === nextRecommendedDay) ?? curriculumDays[0];
  const allCompleted = completedCount === 21;

  return (
    <div className="space-y-8">
      {/* Greeting Header */}
      <section className="pt-2">
        <p className="text-sm text-[#C9A84C] font-medium">
          Roteiro educativo de 21 dias
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#F0ECE5] mt-1.5 text-balance">
          Seu momento de cuidar de você.
        </h1>
        <p className="text-base text-[#B9B3A8] mt-2 max-w-2xl leading-relaxed">
          Um passo por vez, com privacidade e linguagem clara. Os 21 dias organizam sua aprendizagem e não representam um prazo médico.
        </p>
      </section>

      {/* Primary Focal Anchor: Continue where I left off / Start with initial orientation */}
      <section className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-6 sm:p-8">
        {completedCount === 0 && !progress.onboardingCompleted ? (
          <div className="space-y-5">
            <div>
              <p className="text-xs font-medium text-[#C9A84C]">
                Primeiro acesso
              </p>
              <h2 className="font-display text-2xl text-[#F0ECE5] mt-1">
                Comece pela orientação inicial.
              </h2>
              <p className="text-base text-[#B9B3A8] mt-2 max-w-2xl leading-relaxed">
                Leva menos de dois minutos para entender como os 21 dias funcionam, como seu progresso é guardado neste dispositivo e quando buscar avaliação profissional.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenOnboarding}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#C9A84C] text-[#0B0B0B] font-semibold text-sm sm:text-base inline-flex items-center gap-2 hover:bg-[#d8b85e] transition-colors cursor-pointer"
              >
                <span>Ler orientação inicial</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenLesson(1)}
                className="min-h-[48px] px-5 py-3 rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/15 text-[#F0ECE5] font-medium text-sm sm:text-base inline-flex items-center gap-2 hover:bg-[#222222] transition-colors cursor-pointer"
              >
                <span>Ir direto ao Dia 1</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-[#C9A84C]">
                Continuar de onde parei
              </p>
              {completedCount === 0 ? (
                <>
                  <h2 className="font-display text-2xl text-[#F0ECE5]">
                    Comece pela orientação inicial ou inicie o Dia 1.
                  </h2>
                  <p className="text-sm sm:text-base text-[#B9B3A8]">
                    Dia {resumeLesson.day} · {resumeLesson.title} · {resumeLesson.readingDurationLabel}
                  </p>
                </>
              ) : (
                <>
                  <h2 className="font-display text-2xl text-[#F0ECE5]">
                    Dia {resumeLesson.day}: {resumeLesson.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#B9B3A8]">
                    {resumeLesson.objective}
                  </p>
                  <p className="text-xs text-[#8C867C]">
                    Semana {resumeLesson.week} · {resumeLesson.category} · {resumeLesson.readingDurationLabel}
                  </p>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenLesson(resumeLesson.day)}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#C9A84C] text-[#0B0B0B] font-semibold text-sm sm:text-base inline-flex items-center gap-2 hover:bg-[#d8b85e] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{hasAnyProgress ? 'Continuar aula' : 'Abrir Dia 1'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {completedCount === 0 && (
                <button
                  type="button"
                  onClick={onOpenOnboarding}
                  className="min-h-[48px] px-5 py-3 rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/15 text-[#F0ECE5] font-medium text-sm inline-flex items-center gap-2 hover:bg-[#222222] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Orientação inicial</span>
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Real Progress Summary (no invented achievements) */}
      <section aria-label="Resumo atual do aprendizado" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5">
          <p className="text-xs text-[#8C867C]">Dia atual de aprendizado</p>
          <p className="text-2xl font-semibold text-[#F0ECE5] mt-1 tabular-nums">
            Dia {currentLearningDay} de 21
          </p>
          <p className="text-xs text-[#B9B3A8] mt-1.5">
            Todos os dias permanecem acessíveis sem bloqueio.
          </p>
        </div>

        <div className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5">
          <p className="text-xs text-[#8C867C]">Aulas concluídas</p>
          <p className="text-2xl font-semibold text-[#F0ECE5] mt-1 tabular-nums">
            {completedCount} de 21
          </p>
          <p className="text-xs text-[#B9B3A8] mt-1.5">
            {completedCount === 0
              ? 'Nenhuma aula marcada como concluída ainda.'
              : allCompleted
                ? 'Você concluiu todas as 21 aulas do roteiro.'
                : `Faltam ${21 - completedCount} aulas para completar o roteiro.`}
          </p>
        </div>

        <div className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[#8C867C]">Próxima atividade recomendada</p>
            <p className="text-base font-semibold text-[#F0ECE5] mt-1 leading-snug">
              {allCompleted
                ? 'Revisão livre na biblioteca ou Continuidade'
                : `Dia ${recommendedLesson.day}: ${recommendedLesson.activity.title}`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => (allCompleted ? onOpenMaterialsSection('continuidade') : onOpenLesson(recommendedLesson.day))}
            className="mt-3 text-sm font-medium text-[#C9A84C] hover:underline inline-flex items-center gap-1.5 self-start min-h-[44px] cursor-pointer"
          >
            <span>{allCompleted ? 'Organizar continuidade' : 'Abrir atividade'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Quick Links: Breathing, Materials, Safety, Path */}
      <section aria-label="Atalhos úteis" className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl text-[#F0ECE5]">Acesso rápido</h2>
          <button
            type="button"
            onClick={onOpenPath}
            className="text-sm text-[#C9A84C] hover:underline inline-flex items-center gap-1 min-h-[44px] cursor-pointer"
          >
            <span>Ver os 21 dias</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => onOpenMaterialsSection('tranquilidade')}
            className="text-left rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 hover:border-[#C9A84C]/40 transition-colors cursor-pointer min-h-[112px] flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-base font-semibold text-[#F0ECE5]">Respiração e calma</span>
              <Wind className="w-5 h-5 text-[#C9A84C] shrink-0" />
            </div>
            <p className="text-sm text-[#B9B3A8] mt-2">
              Guia de respiração confortável e aterramento no Protocolo de tranquilidade.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onOpenMaterialsSection('modo-noite')}
            className="text-left rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 hover:border-[#C9A84C]/40 transition-colors cursor-pointer min-h-[112px] flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-base font-semibold text-[#F0ECE5]">Materiais de apoio</span>
              <Layers className="w-5 h-5 text-[#C9A84C] shrink-0" />
            </div>
            <p className="text-sm text-[#B9B3A8] mt-2">
              Alimentação equilibrada, Modo Noite sem pressão e guia de continuidade.
            </p>
          </button>

          <button
            type="button"
            onClick={onOpenSafety}
            className="text-left rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 hover:border-[#C9A84C]/40 transition-colors cursor-pointer min-h-[112px] flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-base font-semibold text-[#F0ECE5]">Orientações de segurança</span>
              <ShieldAlert className="w-5 h-5 text-[#C9A84C] shrink-0" />
            </div>
            <p className="text-sm text-[#B9B3A8] mt-2">
              Sinais de alerta, cuidados pós-cirúrgicos e quando procurar avaliação médica.
            </p>
          </button>
        </div>
      </section>

      {/* Quiet educational footer note */}
      <section className="rounded-2xl bg-[#141414] border border-[#F0ECE5]/8 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <BookOpen className="w-5 h-5 text-[#8C867C] shrink-0 mt-0.5" />
          <p className="text-sm text-[#B9B3A8] leading-relaxed">
            Este programa é educativo. Não substitui avaliação médica ou fisioterapêutica. Não altere medicamentos por conta própria.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenOnboarding}
          className="text-sm font-medium text-[#F0ECE5] hover:text-[#C9A84C] inline-flex items-center gap-1.5 shrink-0 min-h-[44px] cursor-pointer"
        >
          <Compass className="w-4 h-4" />
          <span>Rever orientação</span>
        </button>
      </section>
    </div>
  );
};
