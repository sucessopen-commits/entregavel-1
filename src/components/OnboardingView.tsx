import React from 'react';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { onboardingData } from '../data/materials';

interface OnboardingViewProps {
  alreadyCompleted: boolean;
  onCompleteAndStart: () => void;
  onOpenSafety: () => void;
  onBackHome: () => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  alreadyCompleted,
  onCompleteAndStart,
  onOpenSafety,
  onBackHome,
}) => {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-medium text-[#C9A84C]">Primeiros passos</p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#F0ECE5]">
          {onboardingData.title}
        </h1>
        <p className="text-base text-[#B9B3A8] leading-relaxed">
          {onboardingData.subtitle}
        </p>
      </div>

      {/* Mandatory Educational Disclaimer */}
      <div className="rounded-2xl bg-[#181818] border border-[#C9A84C]/35 p-5 flex items-start gap-3.5">
        <ShieldAlert className="w-5 h-5 text-[#C9A84C] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="text-sm sm:text-base font-medium text-[#F0ECE5] leading-relaxed">
            {onboardingData.disclaimer}
          </p>
          <button
            type="button"
            onClick={onOpenSafety}
            className="text-sm text-[#C9A84C] hover:underline inline-flex items-center min-h-[44px] cursor-pointer"
          >
            Ler orientações completas de segurança
          </button>
        </div>
      </div>

      {/* 5 concise informational blocks */}
      <div className="space-y-4">
        {onboardingData.items.map((item, idx) => (
          <section
            key={item.heading}
            className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6"
          >
            <h2 className="text-base sm:text-lg font-semibold text-[#F0ECE5]">
              0{idx + 1}. {item.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#B9B3A8] mt-2 leading-relaxed">
              {item.body}
            </p>
          </section>
        ))}
      </div>

      {/* Direct non-blocking actions */}
      <div className="pt-2 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onCompleteAndStart}
          className="min-h-[48px] px-6 py-3 rounded-xl bg-[#C9A84C] text-[#0B0B0B] font-semibold text-sm sm:text-base inline-flex items-center gap-2 hover:bg-[#d8b85e] transition-colors cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{alreadyCompleted ? 'Ir para o Dia 1' : 'Entendi, começar pelo Dia 1'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[48px] px-5 py-3 rounded-xl bg-[#181818] border border-[#F0ECE5]/15 text-[#F0ECE5] font-medium text-sm hover:bg-[#222222] transition-colors cursor-pointer"
        >
          Voltar ao Início
        </button>
      </div>
    </div>
  );
};
