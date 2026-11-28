import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  ExternalLink,
  Play,
  Search,
  Video,
  X,
} from 'lucide-react';
import { appConfig } from '../config/appConfig';
import { curriculumDays } from '../data/curriculum';
import type { LessonCategory } from '../types/curriculum';

export interface VideoLesson {
  id: string;
  title: string;
  channel: string;
}

export const LESSONS: VideoLesson[] = [
  {
    id: 'yNqpHqi4HG8',
    title: 'Aula 1 — Encontrando e contraindo o músculo certo',
    channel: 'iPelvis',
  },
  {
    id: 'W9JCx09sEos',
    title: 'Aula 2 — Como treinar o assoalho pélvico masculino',
    channel: 'Gabriela Sivini',
  },
  {
    id: 'SnHmVTy-89Q',
    title: 'Aula 3 — Exercícios de Kegel para fazer em casa',
    channel: 'Vida Saudável - Fitness em Casa',
  },
  {
    id: '77VuMYw18Zc',
    title: 'Aula 4 — Kegel do iniciante ao avançado (em inglês)',
    channel: 'ECO Fitness',
  },
  {
    id: 'WfFafF6woKA',
    title: 'Aula 5 — Fortalecendo a pelve deitado',
    channel: 'Patricia Bueno | Pilates',
  },
  {
    id: 'cMaUaBCzzWA',
    title: 'Aula 6 — Relaxamento do assoalho pélvico (com áudio)',
    channel: 'Corcovado Health & Fitness',
  },
];

const VIDEO_PROGRESS_STORAGE_KEY = 'pratica_confianca_videoaulas_concluidas_v1';

interface LibraryViewProps {
  completedDays: number[];
  onOpenLesson: (day: number) => void;
}

const categories: ('Todas' | LessonCategory)[] = [
  'Todas',
  'Primeiros passos',
  'Corpo e percepção',
  'Respiração e tensão',
  'Rotina de prática',
  'Confiança e comunicação',
  'Revisões',
];

export const LibraryView: React.FC<LibraryViewProps> = ({ completedDays, onOpenLesson }) => {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [completedVideoIds, setCompletedVideoIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(VIDEO_PROGRESS_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      const validIds = new Set(LESSONS.map((l) => l.id));
      return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
    } catch {
      return [];
    }
  });
  const [failedThumbnails, setFailedThumbnails] = useState<Record<string, boolean>>({});

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | LessonCategory>('Todas');
  const [statusFilter, setStatusFilter] = useState<'todas' | 'pendentes' | 'concluidas'>('todas');

  useEffect(() => {
    try {
      window.localStorage.setItem(VIDEO_PROGRESS_STORAGE_KEY, JSON.stringify(completedVideoIds));
    } catch {
      // Ignore storage write errors in restricted browsing modes
    }
  }, [completedVideoIds]);

  const toggleVideoComplete = (id: string) => {
    setCompletedVideoIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return curriculumDays.filter((lesson) => {
      if (selectedCategory !== 'Todas' && lesson.category !== selectedCategory) {
        return false;
      }

      const isCompleted = completedDays.includes(lesson.day);
      if (statusFilter === 'concluidas' && !isCompleted) return false;
      if (statusFilter === 'pendentes' && isCompleted) return false;

      if (!q) return true;

      const fullText = [
        `dia ${lesson.day}`,
        lesson.title,
        lesson.objective,
        lesson.category,
        ...lesson.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
      ]
        .join(' ')
        .toLowerCase();

      return fullText.includes(q);
    });
  }, [searchQuery, selectedCategory, statusFilter, completedDays]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'Todas' || statusFilter !== 'todas';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Todas');
    setStatusFilter('todas');
  };

  return (
    <div className="space-y-10 min-w-0">
      {/* 6 Video Lessons Section */}
      <section aria-label="Aulas em vídeo" className="space-y-6 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-2 min-w-0">
            <p className="text-sm text-[#C9A84C] font-medium">Aulas em vídeo</p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#F0ECE5]">
              Aulas práticas
            </h1>
            <p className="text-base text-[#B9B3A8] max-w-2xl leading-relaxed">
              Toque em qualquer aula para abrir e assistir diretamente aqui na página.
            </p>
          </div>

          <p className="text-sm font-medium text-[#F0ECE5] tabular-nums shrink-0">
            {completedVideoIds.length} de {LESSONS.length} concluídas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {LESSONS.map((lesson, index) => {
            const isOpen = activeVideoId === lesson.id;
            const isCompleted = completedVideoIds.includes(lesson.id);
            const thumbFailed = Boolean(failedThumbnails[lesson.id]);

            return (
              <article
                key={lesson.id}
                className={`rounded-2xl bg-[#181818] border transition-colors flex flex-col justify-between min-w-0 ${
                  isCompleted ? 'border-[#3FA36C]/45' : 'border-[#F0ECE5]/10'
                }`}
              >
                <div className="p-4 sm:p-5 space-y-4 min-w-0">
                  {/* 16:9 Facade Thumbnail or Active YouTube Iframe */}
                  <div className="space-y-2 min-w-0">
                    <div
                      className="rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/10 overflow-hidden"
                      style={{ aspectRatio: '16 / 9', width: '100%' }}
                    >
                      {isOpen ? (
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${lesson.id}?autoplay=1&rel=0&playsinline=1`}
                          title={lesson.title}
                          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                          allowFullScreen
                          referrerPolicy="strict-origin-when-cross-origin"
                          style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveVideoId(lesson.id)}
                          aria-label={`Assistir ${lesson.title}`}
                          className="relative w-full h-full block cursor-pointer group focus-visible:outline-2"
                        >
                          {!thumbFailed ? (
                            <img
                              src={`https://i.ytimg.com/vi/${lesson.id}/hqdefault.jpg`}
                              alt={lesson.title}
                              loading="lazy"
                              onError={() =>
                                setFailedThumbnails((prev) => ({ ...prev, [lesson.id]: true }))
                              }
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-[#141414] flex items-center justify-center px-4 text-center">
                              <span className="text-sm text-[#B9B3A8]">{lesson.title}</span>
                            </div>
                          )}

                          <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-[#0B0B0B]/25 group-hover:bg-[#0B0B0B]/40 transition-colors flex items-center justify-center"
                          >
                            <span className="w-14 h-14 rounded-full bg-[#0B0B0B]/85 border border-[#C9A84C] text-[#C9A84C] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                              <Play className="w-6 h-6 fill-current ml-0.5" />
                            </span>
                          </span>
                        </button>
                      )}
                    </div>

                    {isOpen && (
                      <div className="pt-1">
                        <a
                          href={`https://www.youtube.com/watch?v=${lesson.id}`}
                          target="_blank"
                          rel="noopener"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#C9A84C] hover:underline min-h-[44px]"
                        >
                          <span>Não carregou? Abrir no YouTube</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Lesson Number, Title & Channel Attribution */}
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#C9A84C] tabular-nums">
                        Aula {index + 1} de {LESSONS.length}
                      </span>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#3FA36C] shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Concluída</span>
                        </span>
                      )}
                    </div>

                    <h2 className="text-base sm:text-lg font-semibold text-[#F0ECE5] leading-snug break-words">
                      {lesson.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#B9B3A8]">
                      Vídeo do canal {lesson.channel} no YouTube
                    </p>
                  </div>
                </div>

                {/* Completion Toggle */}
                <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-[#F0ECE5]/8">
                  <button
                    type="button"
                    onClick={() => toggleVideoComplete(lesson.id)}
                    aria-pressed={isCompleted}
                    className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2 border transition-colors cursor-pointer ${
                      isCompleted
                        ? 'bg-[#3FA36C]/20 border-[#3FA36C]/60 text-[#F0ECE5] hover:bg-[#3FA36C]/30'
                        : 'bg-[#0B0B0B] border-[#F0ECE5]/15 text-[#F0ECE5] hover:border-[#C9A84C]'
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#3FA36C] shrink-0" />
                        <span>Concluída</span>
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4 text-[#8C867C] shrink-0" />
                        <span>Marcar como concluída</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Existing 21-Day Written Library */}
      <section aria-label="Biblioteca escrita por tema" className="space-y-6 pt-6 border-t border-[#F0ECE5]/10 min-w-0">
        <div className="space-y-2">
          <p className="text-sm text-[#C9A84C] font-medium">Biblioteca completa</p>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F0ECE5]">
            Aulas por tema
          </h2>
          <p className="text-base text-[#B9B3A8] max-w-2xl leading-relaxed">
            Pesquise por assunto ou filtre por categoria para revisar o que precisar a qualquer momento.
          </p>
        </div>

        {/* Search & Status Controls */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#8C867C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por tema, palavra ou dia (ex.: respiração, dia 4)..."
              aria-label="Buscar aulas"
              className="w-full min-h-[48px] pl-11 pr-10 py-2.5 rounded-xl bg-[#181818] border border-[#F0ECE5]/12 text-sm sm:text-base text-[#F0ECE5] placeholder:text-[#8C867C] focus:border-[#C9A84C] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpar busca"
                className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center text-[#8C867C] hover:text-[#F0ECE5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filtrar por estado de conclusão"
            className="flex items-center gap-1 p-1 rounded-xl bg-[#181818] border border-[#F0ECE5]/12 shrink-0 overflow-x-auto"
          >
            {(
              [
                { id: 'todas', label: 'Todas' },
                { id: 'pendentes', label: 'Pendentes' },
                { id: 'concluidas', label: 'Concluídas' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStatusFilter(item.id)}
                aria-pressed={statusFilter === item.id}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  statusFilter === item.id
                    ? 'bg-[#C9A84C] text-[#0B0B0B] font-semibold'
                    : 'text-[#B9B3A8] hover:text-[#F0ECE5]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filtrar por categoria"
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1F1B12] border-[#C9A84C] text-[#C9A84C]'
                    : 'bg-[#181818] border-[#F0ECE5]/10 text-[#B9B3A8] hover:text-[#F0ECE5] hover:border-[#F0ECE5]/25'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Result Count */}
        <div className="flex items-center justify-between text-xs sm:text-sm text-[#8C867C]">
          <span className="tabular-nums">
            Exibindo {filteredLessons.length} de {curriculumDays.length} aulas
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-[#C9A84C] hover:underline min-h-[44px] inline-flex items-center cursor-pointer"
            >
              Limpar filtros
            </button>
          )}
        </div>

        {/* Lesson Grid or Empty State */}
        {filteredLessons.length === 0 ? (
          <div className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-8 text-center space-y-3">
            <p className="text-base font-medium text-[#F0ECE5]">
              Nenhuma aula encontrada com esses critérios.
            </p>
            <p className="text-sm text-[#B9B3A8]">
              Tente outro termo de busca ou remova os filtros ativos.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C9A84C] text-[#0B0B0B] text-sm font-semibold hover:bg-[#d8b85e] transition-colors cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredLessons.map((lesson) => {
              const isCompleted = completedDays.includes(lesson.day);
              const media = appConfig.lessonMedia[lesson.day];
              const hasVideo = Boolean(media?.videoUrl);

              return (
                <button
                  key={lesson.day}
                  type="button"
                  onClick={() => onOpenLesson(lesson.day)}
                  className="text-left rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 hover:border-[#C9A84C]/45 transition-colors cursor-pointer flex flex-col justify-between gap-4 min-w-0"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-[#B9B3A8] tabular-nums">
                        Dia {lesson.day} · {lesson.category}
                      </span>

                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3FA36C] shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Concluído</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#8C867C] shrink-0">
                          <Circle className="w-4 h-4" />
                          <span>Pendente</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold text-[#F0ECE5] leading-snug break-words">
                      {lesson.title}
                    </h3>

                    <p className="text-sm text-[#B9B3A8] leading-relaxed">
                      {lesson.objective}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#F0ECE5]/8 text-xs text-[#8C867C]">
                    <span className="inline-flex items-center gap-1.5">
                      {hasVideo ? (
                        <>
                          <Video className="w-3.5 h-3.5 text-[#C9A84C]" />
                          <span>
                            Vídeo e leitura · {lesson.readingDurationLabel}
                            {media?.videoDurationLabel ? ` · ${media.videoDurationLabel}` : ''}
                          </span>
                        </>
                      ) : (
                        <>
                          <BookOpen className="w-3.5 h-3.5 text-[#8C867C]" />
                          <span>Leitura · {lesson.readingDurationLabel}</span>
                        </>
                      )}
                    </span>

                    <span className="text-[#C9A84C] font-medium inline-flex items-center gap-1 shrink-0">
                      <span>Ler</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
