import React from 'react';

export const PelvicFloorDiagram: React.FC = () => {
  return (
    <figure className="rounded-2xl bg-[#181818] border border-[#F0ECE5]/10 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
        <figcaption className="text-sm font-medium text-[#F0ECE5]">
          Esquema educativo simplificado — Visão lateral da região pélvica
        </figcaption>
        <span className="text-xs text-[#8C867C]">
          Ilustração esquemática de apoio (não diagnóstica)
        </span>
      </div>

      <div className="w-full overflow-hidden rounded-xl bg-[#0B0B0B] border border-[#F0ECE5]/8 p-4 flex justify-center">
        <svg
          viewBox="0 0 560 280"
          className="w-full max-w-lg h-auto"
          role="img"
          aria-label="Esquema simplificado mostrando osso púbico à frente, bexiga acima, cóccix atrás e a rede do assoalho pélvico na base"
        >
          {/* Subtle pelvic frame */}
          <path
            d="M 110 70 C 110 40, 175 35, 220 55 L 330 55 C 390 35, 445 55, 435 120 C 428 165, 395 205, 360 220"
            fill="none"
            stroke="#F0ECE5"
            strokeOpacity="0.22"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Pubic bone (front) */}
          <ellipse cx="145" cy="182" rx="16" ry="22" fill="#F0ECE5" fillOpacity="0.16" stroke="#F0ECE5" strokeOpacity="0.45" strokeWidth="1.5" />
          <text x="58" y="185" fill="#B9B3A8" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif">
            Osso púbico
          </text>
          <text x="58" y="201" fill="#8C867C" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
            (frente)
          </text>
          <line x1="125" y1="182" x2="128" y2="182" stroke="#F0ECE5" strokeOpacity="0.3" />

          {/* Bladder */}
          <path
            d="M 185 110 C 185 82, 255 82, 255 112 C 255 142, 232 162, 218 164 C 202 162, 185 140, 185 110 Z"
            fill="#C9A84C"
            fillOpacity="0.14"
            stroke="#C9A84C"
            strokeOpacity="0.65"
            strokeWidth="1.75"
          />
          <text x="200" y="126" fill="#F0ECE5" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="500">
            Bexiga
          </text>

          {/* Bowel / Rectum context */}
          <path
            d="M 305 88 C 325 98, 330 142, 316 196"
            fill="none"
            stroke="#F0ECE5"
            strokeOpacity="0.3"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <text x="342" y="128" fill="#B9B3A8" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif">
            Região posterior
          </text>

          {/* Coccyx / Sacrum (back) */}
          <path
            d="M 392 98 C 402 135, 396 175, 368 205"
            fill="none"
            stroke="#F0ECE5"
            strokeOpacity="0.5"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <text x="415" y="170" fill="#B9B3A8" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif">
            Cóccix
          </text>
          <text x="415" y="186" fill="#8C867C" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
            (atrás)
          </text>

          {/* Pelvic floor hammock */}
          <path
            d="M 150 202 Q 258 242 365 204"
            fill="none"
            stroke="#C9A84C"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M 155 196 Q 258 232 360 198"
            fill="none"
            stroke="#3FA36C"
            strokeOpacity="0.7"
            strokeWidth="2.5"
            strokeDasharray="5 4"
            strokeLinecap="round"
          />

          {/* Label for Pelvic Floor */}
          <text x="178" y="256" fill="#C9A84C" fontSize="14" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Assoalho pélvico (rede de sustentação)
          </text>
        </svg>
      </div>

      <p className="mt-3 text-sm text-[#B9B3A8] leading-relaxed">
        Essa rede muscular se estende da parte frontal (osso púbico) até a base da coluna (cóccix). Ela participa da
        sustentação dos órgãos pélvicos e alterna momentos de suporte suave e relaxamento completo.
      </p>
    </figure>
  );
};
