import React from 'react';
import { MPI_CONFIG } from '../config/mpiConfig';

interface MascotGuideProps {
  message: string;
  mood?: 'happy' | 'thinking' | 'celebrate';
  subtitle?: string;
}

export const MascotGuide: React.FC<MascotGuideProps> = ({
  message,
  mood = 'happy',
  subtitle,
}) => {
  return (
    <div className="flex items-start gap-3.5 p-4 rounded-xl bg-emerald-50/60 border border-emerald-200">
      {/* Inline SVG Mascot: Toga si Penjaga Alam */}
      <div className="shrink-0 w-14 h-14 rounded-xl bg-white border border-emerald-200 flex items-center justify-center">
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12"
          role="img"
          aria-label="Maskot Toga Penjaga Alam"
        >
          {/* Sprout leaves on head */}
          <path
            d="M 32 18 C 32 8 20 6 16 10 C 18 16 26 18 32 18 Z"
            fill="#15803D"
          />
          <path
            d="M 32 18 C 32 6 44 4 49 9 C 46 15 38 18 32 18 Z"
            fill="#22C55E"
          />
          {/* Pot / Nature Guardian Body */}
          <circle cx="32" cy="34" r="16" fill="#D9F99D" stroke="#15803D" strokeWidth="2.5" />
          {/* Friendly Eyes */}
          <circle cx="26" cy="32" r="2.2" fill="#18221B" />
          <circle cx="38" cy="32" r="2.2" fill="#18221B" />
          {/* Rosy cheeks */}
          <circle cx="22" cy="36" r="2.2" fill="#FCA5A5" opacity="0.7" />
          <circle cx="42" cy="36" r="2.2" fill="#FCA5A5" opacity="0.7" />
          {/* Smile */}
          {mood === 'celebrate' ? (
            <path
              d="M 26 38 Q 32 45 38 38 Z"
              fill="#15803D"
            />
          ) : mood === 'thinking' ? (
            <line
              x1="28"
              y1="39"
              x2="36"
              y2="39"
              stroke="#18221B"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M 26 37 Q 32 43 38 37"
              fill="none"
              stroke="#18221B"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          )}
          {/* Explorer Leaf Scarf */}
          <path
            d="M 20 47 Q 32 54 44 47 L 40 56 Q 32 58 24 56 Z"
            fill="#15803D"
          />
        </svg>
      </div>

      <div className="space-y-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-emerald-900">{MPI_CONFIG.mascotName}</span>
          {subtitle && (
            <>
              <span aria-hidden="true" className="text-emerald-700">·</span>
              <span className="text-emerald-800 font-medium">{subtitle}</span>
            </>
          )}
        </div>
        <p className="text-sm text-[#18221B] leading-relaxed">{message}</p>
      </div>
    </div>
  );
};
