import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { appConfig } from '../config/appConfig';
import { curriculumDays, weekDescriptions } from '../data/curriculum';

interface PathViewProps {
  completedDays: number[];
  nextRecommendedDay: number;
  editorMode: boolean;
  onOpenLesson: (day: number) => void;
}

export const PathView: React.FC<PathViewProps> = ({
  completedDays,
  nextRecommendedDay,
  editorMode,
  onOpenLesson,
}) => {
  const [selectedWeek, setSelectedWeek] = useState<0 | 1 | 2 | 3>(0);

  const weeksToShow: (1 | 2 | 3)[] = selectedWeek === 0 ? [1, 2, 3] : [selectedWeek];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-sm text-[#C9A84C] font-medium">Roteiro completo</p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#F0ECE5]">
          Meu caminho de 21 dias
        </h1>
        <p className="text-base text-[#B9B3A8] max-w-2xl leading-relaxed">
          Recomendamos seguir a ordem dos dias, mas todas as aulas estão liberadas para você acessar no seu próprio tempo, sem bloqueios.
        </p>
      </div>

      {/* Interactive Week Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filtrar por semana"
        className="flex flex-wrap items-center gap-2 bg-[#141414] p-1.5 rounded-xl border border-[#F0ECE5]/10 w-fit max-w-full"
      >
        {(
          [
            { value: 0, label: 'Todas as semanas' },
            { value: 1, label: 'Semana 1' },
            { value: 2, label: 'Semana 2' },
            { value: 3, label: 'Semana 3' },
          ] as const
        ).map((tab) => {
          const active = selectedWeek === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedWeek(tab.value)}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#C9A84C] text-[#0B0B0B] font-semibold'
                  : 'text-[#B9B3A8] hover:text-[#F0ECE5] hover:bg-[#181818]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Weeks & Days */}
      <div className="space-y-10">
        {weeksToShow.map((weekNum) => {
          const daysInWeek = curriculumDays.filter((d) => d.week === weekNum);
          const completedInWeek = daysInWeek.filter((d) => completedDays.includes(d.day)).length;
          const info = weekDescriptions[weekNum];

          return (
            <section key={weekNum} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#F0ECE5]/10">
                <div>
                  <h2 className="font-display text-2xl text-[#F0ECE5]">{info.title}</h2>
                  <p className="text-sm text-[#B9B3A8] mt-1">{info.subtitle}</p>
                </div>
                <p className="text-sm text-[#B9B3A8] tabular-nums shrink-0">
                  {completedInWeek} de {daysInWeek.length} concluídas
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {daysInWeek.map((lesson) => {
                  const isCompleted = completedDays.includes(lesson.day);
                  const isRecommended = !isCompleted && lesson.day === nextRecommendedDay;
                  const media = appConfig.lessonMedia[lesson.day];
                  const hasVideo = Boolean(media?.videoUrl);

                  return (
                    <button
                      key={lesson.day}
                      type="button"
                      onClick={() => onOpenLesson(lesson.day)}
                      className={`text-left rounded-2xl p-5 border transition-colors cursor-pointer flex flex-col justify-between gap-4 min-h-[140px] ${
                        isRecommended
                          ? 'bg-[#1B1914] border-[#C9A84C]/55 hover:border-[#C9A84C]'
                          : 'bg-[#181818] border-[#F0ECE5]/10 hover:border-[#F0ECE5]/30'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-medium text-[#B9B3A8] tabular-nums">
                            Dia {lesson.day} · {lesson.category}
                            {isRecommended ? ' · Próximo sugerido' : ''}
                          </span>

                          {isCompleted ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3FA36C] shrink-0">
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Concluído</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs text-[#8C867C] shrink-0">
                              <Circle className="w-4 h-4" />
                              <span>Disponível</span>
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg font-semibold text-[#F0ECE5] leading-snug">
                          {lesson.title}
                        </h3>
                        <p className="text-sm text-[#B9B3A8] leading-relaxed">
                          {lesson.objective}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#F0ECE5]/6 text-xs text-[#8C867C]">
                        <span>
                          {hasVideo
                            ? `Leitura e vídeo · ${lesson.readingDurationLabel}${
                                media?.videoDurationLabel ? ` · ${media.videoDurationLabel}` : ''
                              }`
                            : `Leitura · ${lesson.readingDurationLabel}`}
                        </span>
                        <span className="text-[#C9A84C] font-medium inline-flex items-center gap-1 shrink-0">
                          <span>Abrir</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      {editorMode && !hasVideo && (
                        <p className="text-xs font-mono text-[#C9A84C]/90 pt-1">
                          [INSERIR VIDEOAULA AUTORIZADA]
                          {media?.hasPracticalDemonstration && !media?.reviewedForRelease
                            ? ' · Requer revisão qualificada'
                            : ''}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
