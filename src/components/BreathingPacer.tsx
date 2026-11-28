import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

interface BreathingPacerProps {
  title?: string;
}

const INHALE_SECONDS = 4;
const EXHALE_SECONDS = 6;
const CYCLE_SECONDS = INHALE_SECONDS + EXHALE_SECONDS;

export const BreathingPacer: React.FC<BreathingPacerProps> = ({
  title = 'Guia visual de respiração confortável',
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (next % CYCLE_SECONDS === 0) {
          setCyclesCompleted((c) => c + 1);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  const positionInCycle = elapsedSeconds % CYCLE_SECONDS;
  const isInhale = positionInCycle < INHALE_SECONDS;
  const phaseRemaining = isInhale
    ? INHALE_SECONDS - positionInCycle
    : CYCLE_SECONDS - positionInCycle;

  const progressRatio = isInhale
    ? (positionInCycle + 1) / INHALE_SECONDS
    : 1 - (positionInCycle - INHALE_SECONDS + 1) / EXHALE_SECONDS;

  const handleReset = () => {
    setIsRunning(false);
    setElapsedSeconds(0);
    setCyclesCompleted(0);
  };

  return (
    <div className="rounded-2xl bg-[#0B0B0B] border border-[#F0ECE5]/10 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <p className="text-sm font-semibold text-[#F0ECE5]">{title}</p>
          <p className="text-xs text-[#8C867C]">
            Ritmo sugestivo e flexível (sem prender o ar) · Pare se sentir desconforto
          </p>
        </div>
        <span className="text-xs text-[#B9B3A8] tabular-nums">
          Ciclos feitos: {cyclesCompleted}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6 py-2">
        <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
          <div
            aria-hidden="true"
            className="w-24 h-24 rounded-full border border-[#C9A84C]/50 bg-[#C9A84C]/10 transition-transform duration-1000 ease-out flex items-center justify-center"
            style={{
              transform: isRunning
                ? `scale(${0.78 + progressRatio * 0.34})`
                : 'scale(0.88)',
            }}
          >
            <span className="text-lg font-semibold text-[#F0ECE5] tabular-nums">
              {isRunning ? `${phaseRemaining}s` : 'Pronto'}
            </span>
          </div>
        </div>

        <div className="flex-1 text-center sm:text-left">
          <p className="text-base font-medium text-[#F0ECE5]">
            {!isRunning && elapsedSeconds === 0
              ? 'Inspire suave e solte o ar sem pressa'
              : isInhale
                ? 'Inspire pelo nariz de forma confortável'
                : 'Solte o ar devagar, relaxando os ombros'}
          </p>
          <p className="text-sm text-[#B9B3A8] mt-1">
            Este ritmo é apenas uma referência visual. Se preferir respirar mais curto ou mais lento, siga o conforto do seu corpo.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-4">
            <button
              type="button"
              onClick={() => setIsRunning((prev) => !prev)}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C9A84C] text-[#0B0B0B] font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#d8b85e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isRunning ? 'Pausar guia' : elapsedSeconds > 0 ? 'Retomar guia' : 'Iniciar 4 a 6 ciclos'}
            </button>

            {elapsedSeconds > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#181818] border border-[#F0ECE5]/15 text-[#F0ECE5] text-sm font-medium inline-flex items-center gap-2 hover:bg-[#242424] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reiniciar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
