import React from 'react';
import {
  AlertTriangle,
  Check,
  Download,
  Moon,
  Repeat,
  ShieldAlert,
  Utensils,
  Wind,
} from 'lucide-react';
import { appConfig } from '../config/appConfig';
import { materialsData } from '../data/materials';
import type { ContinuityPlan, LessonCategory, LocalProgressState } from '../types/curriculum';
import { BreathingPacer } from './BreathingPacer';

interface MaterialsViewProps {
  activeSection: 'alimentacao' | 'tranquilidade' | 'modo-noite' | 'continuidade';
  progress: LocalProgressState;
  editorMode: boolean;
  onSelectSection: (section: 'alimentacao' | 'tranquilidade' | 'modo-noite' | 'continuidade') => void;
  onToggleNightItem: (index: number) => void;
  onUpdateContinuityPlan: (partial: Partial<ContinuityPlan>) => void;
  onOpenLibrary: () => void;
  onOpenSafety: () => void;
}

const sectionIcons: Record<
  'alimentacao' | 'tranquilidade' | 'modo-noite' | 'continuidade',
  React.ComponentType<{ className?: string }>
> = {
  alimentacao: Utensils,
  tranquilidade: Wind,
  'modo-noite': Moon,
  continuidade: Repeat,
};

const focusTopics: LessonCategory[] = [
  'Respiração e tensão',
  'Corpo e percepção',
  'Confiança e comunicação',
  'Rotina de prática',
];

export const MaterialsView: React.FC<MaterialsViewProps> = ({
  activeSection,
  progress,
  editorMode,
  onSelectSection,
  onToggleNightItem,
  onUpdateContinuityPlan,
  onOpenLibrary,
  onOpenSafety,
}) => {
  const currentMaterial =
    materialsData.find((m) => m.id === activeSection) ?? materialsData[0];
  const assetConfig = appConfig.materialAssets[currentMaterial.id];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-sm text-[#C9A84C] font-medium">Guias de apoio</p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#F0ECE5]">
          Materiais
        </h1>
        <p className="text-base text-[#B9B3A8] max-w-2xl leading-relaxed">
          Todo o conteúdo essencial está disponível por escrito aqui dentro, para leitura direta sem depender de arquivos externos.
        </p>
      </div>

      {/* Section Switcher */}
      <div
        role="tablist"
        aria-label="Seções de materiais"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {materialsData.map((section) => {
          const Icon = sectionIcons[section.id];
          const isSelected = section.id === currentMaterial.id;
          return (
            <button
              key={section.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectSection(section.id)}
              className={`min-h-[60px] p-4 rounded-2xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#1D1A12] border-[#C9A84C] text-[#F0ECE5]'
                  : 'bg-[#181818] border-[#F0ECE5]/10 text-[#B9B3A8] hover:text-[#F0ECE5] hover:border-[#F0ECE5]/25'
              }`}
            >
              <Icon
                className={`w-5 h-5 shrink-0 ${isSelected ? 'text-[#C9A84C]' : 'text-[#8C867C]'}`}
              />
              <span className="text-sm font-semibold leading-snug">{section.title}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Material Content */}
      <article className="max-w-3xl space-y-6">
        <header className="space-y-3 border-b border-[#F0ECE5]/10 pb-5">
          <h2 className="font-display text-2xl sm:text-3xl text-[#F0ECE5]">
            {currentMaterial.title}
          </h2>
          <p className="text-base text-[#B9B3A8] leading-relaxed">
            {currentMaterial.intro}
          </p>
          <div className="rounded-xl bg-[#181818] border border-[#F0ECE5]/10 p-4 flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#B9B3A8] leading-relaxed">
              {currentMaterial.educationalNotice}
            </p>
          </div>
        </header>

        {/* Written Blocks */}
        <div className="space-y-6">
          {currentMaterial.blocks.map((block) => (
            <section key={block.heading} className="space-y-3">
              <h3 className="font-display text-xl text-[#F0ECE5]">{block.heading}</h3>
              {block.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base text-[#F0ECE5]/90 leading-[1.7]">
                  {p}
                </p>
              ))}
              {block.bullets && (
                <ul className="space-y-2.5 pt-1">
                  {block.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#B9B3A8] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] mt-2.5 shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Interactive Breathing Helper inside Protocolo de tranquilidade */}
        {currentMaterial.id === 'tranquilidade' && (
          <section className="pt-2">
            <BreathingPacer title="Prática guiada do Protocolo de tranquilidade" />
          </section>
        )}

        {/* Interactive Checklist inside Modo Noite */}
        {currentMaterial.id === 'modo-noite' && currentMaterial.checklist && (
          <section className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-xl text-[#F0ECE5]">
                Checklist de preparação tranquila
              </h3>
              <span className="text-xs text-[#8C867C] tabular-nums">
                {progress.nightModeChecklist.length} de {currentMaterial.checklist.length}
              </span>
            </div>

            <div className="space-y-2">
              {currentMaterial.checklist.map((item, idx) => {
                const checked = progress.nightModeChecklist.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => onToggleNightItem(idx)}
                    className={`w-full min-h-[48px] p-3.5 rounded-xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                      checked
                        ? 'bg-[#121D17] border-[#3FA36C]/45 text-[#F0ECE5]'
                        : 'bg-[#0B0B0B] border-[#F0ECE5]/10 text-[#B9B3A8] hover:border-[#F0ECE5]/25'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                        checked
                          ? 'bg-[#3FA36C] border-[#3FA36C] text-[#0B0B0B]'
                          : 'border-[#8C867C]'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed">{item}</span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Editable Continuity Schedule inside Continuidade */}
        {currentMaterial.id === 'continuidade' && (
          <section className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6 space-y-5">
            <div>
              <h3 className="font-display text-xl text-[#F0ECE5]">
                Sua rotina editável de continuidade
              </h3>
              <p className="text-sm text-[#B9B3A8] mt-1">
                Escolha uma frequência sustentável para revisitar leituras e respiração confortável. A intensidade não aumenta automaticamente.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="continuity-days"
                  className="block text-xs font-medium text-[#B9B3A8] mb-2"
                >
                  Dias por semana
                </label>
                <select
                  id="continuity-days"
                  value={progress.continuityPlan.daysPerWeek}
                  onChange={(e) =>
                    onUpdateContinuityPlan({ daysPerWeek: Number(e.target.value) })
                  }
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/15 text-sm text-[#F0ECE5]"
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'dia por semana' : 'dias por semana'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="continuity-period"
                  className="block text-xs font-medium text-[#B9B3A8] mb-2"
                >
                  Período preferido
                </label>
                <select
                  id="continuity-period"
                  value={progress.continuityPlan.preferredPeriod}
                  onChange={(e) =>
                    onUpdateContinuityPlan({
                      preferredPeriod: e.target.value as ContinuityPlan['preferredPeriod'],
                    })
                  }
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/15 text-sm text-[#F0ECE5]"
                >
                  <option value="manha">Manhã</option>
                  <option value="tarde">Tarde</option>
                  <option value="noite">Noite</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="continuity-focus"
                  className="block text-xs font-medium text-[#B9B3A8] mb-2"
                >
                  Tema principal de revisão
                </label>
                <select
                  id="continuity-focus"
                  value={progress.continuityPlan.focusTopic}
                  onChange={(e) =>
                    onUpdateContinuityPlan({
                      focusTopic: e.target.value as LessonCategory,
                    })
                  }
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/15 text-sm text-[#F0ECE5]"
                >
                  {focusTopics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenLibrary}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#C9A84C] text-[#0B0B0B] text-sm font-semibold hover:bg-[#d8b85e] transition-colors cursor-pointer"
              >
                Abrir biblioteca de aulas
              </button>
              <button
                type="button"
                onClick={onOpenSafety}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/15 text-[#F0ECE5] text-sm font-medium hover:bg-[#222222] transition-colors cursor-pointer"
              >
                Quando procurar ajuda profissional
              </button>
            </div>
          </section>
        )}

        {/* Downloadable File Slot (Real URL if configured; Editor flag ONLY in editorMode) */}
        {assetConfig?.downloadUrl ? (
          <div className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#F0ECE5]">
                {assetConfig.fileLabel || 'Arquivo complementar autorizado'}
              </p>
              <p className="text-xs text-[#8C867C] mt-0.5">
                Disponível para consulta offline neste dispositivo.
              </p>
            </div>
            <a
              href={assetConfig.downloadUrl}
              download
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#C9A84C] text-[#0B0B0B] text-sm font-semibold inline-flex items-center gap-2 shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Baixar</span>
            </a>
          </div>
        ) : (
          editorMode && (
            <div className="rounded-2xl bg-[#1D1910] border border-[#C9A84C]/45 p-5 space-y-1.5">
              <div className="flex items-center gap-2 text-[#C9A84C] text-sm font-semibold">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>[INSERIR ARQUIVO AUTORIZADO]</span>
              </div>
              <p className="text-xs text-[#B9B3A8]">
                Opcional para “{currentMaterial.title}”. O texto completo já funciona no aplicativo sem depender de PDF.
              </p>
            </div>
          )
        )}

        {/* Honest Access Policy Note */}
        <p className="text-xs text-[#8C867C] leading-relaxed pt-2 border-t border-[#F0ECE5]/8">
          {appConfig.accessPolicy.summary}
        </p>
      </article>
    </div>
  );
};
