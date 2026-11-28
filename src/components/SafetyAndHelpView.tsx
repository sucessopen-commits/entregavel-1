import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  HelpCircle,
  Lock,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { appConfig } from '../config/appConfig';
import { curriculumDays } from '../data/curriculum';
import { safetyData } from '../data/materials';

interface SafetyViewProps {
  onBack: () => void;
}

export const SafetyView: React.FC<SafetyViewProps> = ({ onBack }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="min-h-[44px] px-3 -ml-3 rounded-xl text-sm font-medium text-[#B9B3A8] hover:text-[#F0ECE5] inline-flex items-center gap-2 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Voltar</span>
      </button>

      <div className="space-y-2">
        <p className="text-sm text-[#C9A84C] font-medium">Cuidado responsável</p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#F0ECE5]">
          {safetyData.title}
        </h1>
        <p className="text-base text-[#B9B3A8] leading-relaxed">{safetyData.subtitle}</p>
      </div>

      <div className="rounded-2xl bg-[#181818] border border-[#C9A84C]/35 p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#C9A84C] shrink-0 mt-0.5" />
        <p className="text-sm sm:text-base font-medium text-[#F0ECE5] leading-relaxed">
          {safetyData.mandatoryStatement}
        </p>
      </div>

      <div className="space-y-4">
        {safetyData.points.map((point) => (
          <section
            key={point.heading}
            className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6 space-y-2"
          >
            <h2 className="text-lg font-semibold text-[#F0ECE5]">{point.heading}</h2>
            <p className="text-sm sm:text-base text-[#B9B3A8] leading-relaxed">{point.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
};

interface HelpViewProps {
  editorMode: boolean;
  onToggleEditorMode: () => void;
  onBack: () => void;
  onOpenSafety: () => void;
}

export const HelpView: React.FC<HelpViewProps> = ({
  editorMode,
  onToggleEditorMode,
  onBack,
  onOpenSafety,
}) => {
  const unreviewedPracticalCount = curriculumDays.filter((d) => {
    const media = appConfig.lessonMedia[d.day];
    return media?.hasPracticalDemonstration && !media?.reviewedForRelease;
  }).length;

  const missingVideoCount = curriculumDays.filter(
    (d) => !appConfig.lessonMedia[d.day]?.videoUrl
  ).length;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="min-h-[44px] px-3 -ml-3 rounded-xl text-sm font-medium text-[#B9B3A8] hover:text-[#F0ECE5] inline-flex items-center gap-2 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Voltar</span>
      </button>

      <div className="space-y-2">
        <p className="text-sm text-[#C9A84C] font-medium">Atendimento e transparência</p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#F0ECE5]">
          Ajuda
        </h1>
        <p className="text-base text-[#B9B3A8] leading-relaxed">
          Informações sobre canal de suporte, política de acesso e configurações desta versão.
        </p>
      </div>

      {/* Configurable Support Channel */}
      <section className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="w-5 h-5 text-[#C9A84C]" />
          <h2 className="text-lg font-semibold text-[#F0ECE5]">Canal de suporte</h2>
        </div>

        {appConfig.support.configured ? (
          <div className="space-y-2">
            <p className="text-sm sm:text-base text-[#B9B3A8]">
              {appConfig.support.instructions}
            </p>
            {appConfig.support.contactHref ? (
              <a
                href={appConfig.support.contactHref}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#C9A84C] text-[#0B0B0B] font-semibold text-sm inline-flex items-center"
              >
                {appConfig.support.channelName}: {appConfig.support.contactValue}
              </a>
            ) : (
              <p className="text-sm text-[#F0ECE5]">
                {appConfig.support.channelName}: {appConfig.support.contactValue}
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm sm:text-base text-[#B9B3A8] leading-relaxed">
              O canal de atendimento direto ainda está sendo configurado pelo responsável por este programa. Para dúvidas de saúde individuais, procure atendimento médico ou fisioterapêutico presencial.
            </p>
            {editorMode && (
              <div className="rounded-xl bg-[#1D1910] border border-[#C9A84C]/45 p-4 text-sm text-[#C9A84C] font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>[CONFIGURAR CANAL REAL DE SUPORTE]</span>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Access Policy & Legal */}
      <section className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6 space-y-3">
        <h2 className="text-lg font-semibold text-[#F0ECE5]">Política de acesso e privacidade</h2>
        <p className="text-sm sm:text-base text-[#B9B3A8] leading-relaxed">
          {appConfig.accessPolicy.summary}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={onOpenSafety}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/15 text-sm font-medium text-[#F0ECE5] hover:border-[#C9A84C] transition-colors cursor-pointer"
          >
            Ler página de Segurança e cuidados
          </button>
          {appConfig.legalLinks.termsUrl && (
            <a
              href={appConfig.legalLinks.termsUrl}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/15 text-sm text-[#B9B3A8] inline-flex items-center"
            >
              Termos de uso
            </a>
          )}
          {appConfig.legalLinks.privacyUrl && (
            <a
              href={appConfig.legalLinks.privacyUrl}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/15 text-sm text-[#B9B3A8] inline-flex items-center"
            >
              Política de privacidade
            </a>
          )}
        </div>
      </section>

      {/* Editor Mode Switch & Audit Panel */}
      <section className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <SlidersHorizontal className="w-5 h-5 text-[#C9A84C] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-semibold text-[#F0ECE5]">
                Modo Editor (Pré-visualização de configuração)
              </h2>
              <p className="text-xs sm:text-sm text-[#8C867C]">
                Exibe espaços de vídeo pendentes, arquivos para inserção, revisão profissional e status de autenticação.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleEditorMode}
            aria-pressed={editorMode}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold shrink-0 cursor-pointer transition-colors ${
              editorMode
                ? 'bg-[#C9A84C] text-[#0B0B0B]'
                : 'bg-[#0B0B0B] border border-[#F0ECE5]/15 text-[#F0ECE5] hover:border-[#C9A84C]'
            }`}
          >
            {editorMode ? 'Modo Editor ativo (desativar)' : 'Ativar Modo Editor'}
          </button>
        </div>

        {editorMode && (
          <div className="pt-4 border-t border-[#F0ECE5]/10 space-y-4 text-sm">
            <div className="rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/10 p-4 space-y-2">
              <div className="flex items-center gap-2 text-[#C9A84C] font-semibold">
                <Lock className="w-4 h-4 shrink-0" />
                <span>Autenticação de cliente: NÃO CONFIGURADA</span>
              </div>
              <p className="text-xs sm:text-sm text-[#B9B3A8] leading-relaxed">
                {appConfig.authIntegration.statusNote}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/10 p-4">
                <p className="text-xs text-[#8C867C]">Videoaulas pendentes</p>
                <p className="text-lg font-semibold text-[#F0ECE5] tabular-nums mt-0.5">
                  {missingVideoCount} de 21 aulas
                </p>
                <p className="text-xs text-[#B9B3A8] mt-1">
                  Editar em <code className="text-[#C9A84C]">src/config/appConfig.ts</code>
                </p>
              </div>

              <div className="rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/10 p-4">
                <p className="text-xs text-[#8C867C]">Práticas aguardando revisão qualificada</p>
                <p className="text-lg font-semibold text-[#C9A84C] tabular-nums mt-0.5">
                  {unreviewedPracticalCount} aulas práticas
                </p>
                <p className="text-xs text-[#B9B3A8] mt-1">
                  Não declarar validação clínica sem revisão profissional.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/10 p-4 space-y-2">
              <p className="text-xs font-semibold text-[#F0ECE5]">
                Auditoria de revisão prática por dia
              </p>
              <div className="max-h-56 overflow-y-auto divide-y divide-[#F0ECE5]/8 pr-1">
                {curriculumDays.map((d) => {
                  const media = appConfig.lessonMedia[d.day];
                  return (
                    <div
                      key={d.day}
                      className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
                    >
                      <span className="text-[#F0ECE5] tabular-nums">
                        Dia {d.day}: {d.title}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 shrink-0 ${
                          media?.reviewedForRelease ? 'text-[#3FA36C]' : 'text-[#C9A84C]'
                        }`}
                      >
                        {media?.reviewedForRelease ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Revisado</span>
                          </>
                        ) : (
                          <span>
                            {media?.hasPracticalDemonstration
                              ? 'Requer revisão qualificada'
                              : 'Revisão editorial pendente'}
                          </span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
