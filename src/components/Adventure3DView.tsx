import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Gamepad2,
  Maximize2,
  Minimize2,
} from 'lucide-react';

const GAME_3D_URL =
  '/assets/aistudio/petualangan_budidaya_tanaman_obat_golden_botanical_sanctuary__1__f12b8607.html';

interface Adventure3DViewProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onBackHome: () => void;
}

export const Adventure3DView: React.FC<Adventure3DViewProps> = ({
  isCompleted,
  onToggleComplete,
  onBackHome,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#0F4C5C] text-[#FFFBEB]">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-30 bg-[#0F4C5C]/95 backdrop-blur-sm border-b border-amber-400/30">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#0F4C5C] bg-[#FFFBEB] hover:bg-amber-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 min-w-0">
              <Gamepad2 className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
              <span className="text-sm font-bold truncate">
                Petualangan 3D · Golden Botanical Sanctuary
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsExpanded((v) => !v)}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-200 bg-[#134E4A] border border-amber-400/40 rounded-lg hover:bg-teal-900 transition-colors whitespace-nowrap"
            >
              {isExpanded ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tampilan Normal</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Perluas Layar</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleComplete}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                isCompleted
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-amber-500 text-[#0F4C5C] hover:bg-amber-400'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Selesai Dimainkan</span>
                </>
              ) : (
                <>
                  <Circle className="w-4 h-4" aria-hidden="true" />
                  <span>Tandai Selesai</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Embedded 3D Game Viewport */}
      <main
        className={`flex-1 w-full mx-auto flex flex-col ${
          isExpanded ? 'p-0' : 'max-w-[1400px] p-2 sm:p-4'
        }`}
      >
        <div
          className={`flex-1 w-full bg-[#134E4A] overflow-hidden ${
            isExpanded
              ? 'min-h-[calc(100vh-3.5rem)]'
              : 'rounded-xl border border-amber-400/40 shadow-2xl min-h-[calc(100vh-5.5rem)]'
          }`}
        >
          <iframe
            src={GAME_3D_URL}
            title="Game Petualangan 3D Budidaya Tanaman Obat — Golden Botanical Sanctuary"
            className={`w-full h-full border-0 block ${
              isExpanded ? 'min-h-[calc(100vh-3.5rem)]' : 'min-h-[calc(100vh-5.5rem)]'
            }`}
            allow="fullscreen"
          />
        </div>
      </main>
    </div>
  );
};
