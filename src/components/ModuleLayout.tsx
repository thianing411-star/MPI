import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Cpu,
  FlaskConical,
  Ruler,
  Wrench,
  ChevronDown,
  ChevronUp,
  Target,
} from 'lucide-react';
import { ModuleId } from '../types/mpi';
import { PROBLEM_MODULES } from '../data/budidayaData';

interface ModuleLayoutProps {
  moduleId: ModuleId;
  completedIds: ModuleId[];
  onBackHome: () => void;
  onSelectModule: (id: ModuleId) => void;
  onToggleComplete: (id: ModuleId) => void;
  onOpenObjectives: () => void;
  children: React.ReactNode;
}

export const ModuleLayout: React.FC<ModuleLayoutProps> = ({
  moduleId,
  completedIds,
  onBackHome,
  onSelectModule,
  onToggleComplete,
  onOpenObjectives,
  children,
}) => {
  const [showStemDeck, setShowStemDeck] = useState(false);
  const currentModule = PROBLEM_MODULES.find((m) => m.id === moduleId)!;
  const isCompleted = completedIds.includes(moduleId);
  const nextId = moduleId < 5 ? ((moduleId + 1) as ModuleId) : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5]">
      {/* Sticky Module Top Bar — respects mobile sticky height cap */}
      <header className="sticky top-0 z-30 bg-[#F7F8F5]/95 backdrop-blur-sm border-b border-[#E2E6DF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-[#18221B] bg-white border border-[#D4DBD0] rounded-lg hover:bg-[#EEF2EC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-700"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-800" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>

          {/* Module Stepper 1–5 (desktop) */}
          <nav
            aria-label="Navigasi Tahap Masalah"
            className="hidden md:flex items-center gap-1.5"
          >
            {PROBLEM_MODULES.map((mod) => {
              const done = completedIds.includes(mod.id);
              const active = mod.id === moduleId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onSelectModule(mod.id)}
                  title={mod.title}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                    active
                      ? 'bg-[#18221B] text-white'
                      : done
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                      : 'text-[#4A584F] hover:bg-white hover:text-[#18221B]'
                  }`}
                >
                  {done ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                  ) : (
                    <span className="font-mono tabular-nums">{mod.id}.</span>
                  )}
                  <span className="max-w-[120px] truncate">{mod.shortTitle}</span>
                </button>
              );
            })}
          </nav>

          {/* Completion Status & Toggle */}
          <button
            type="button"
            onClick={() => onToggleComplete(moduleId)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-700 ${
              isCompleted
                ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                : 'bg-white text-[#18221B] border border-[#D4DBD0] hover:border-emerald-700 hover:text-emerald-800'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Selesai</span>
              </>
            ) : (
              <>
                <Circle className="w-4 h-4 text-[#6B7A70] shrink-0" aria-hidden="true" />
                <span>Tandai Selesai</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Problem Header & Context */}
        <section className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#526057]">
                <span>Prakarya SMP Kelas VIII</span>
                <span aria-hidden="true">·</span>
                <span>{currentModule.stemFocus}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{currentModule.estimatedMinutes} menit</span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    isCompleted ? 'text-emerald-800 font-semibold' : 'text-[#526057]'
                  }
                >
                  {isCompleted ? 'Status: Selesai' : 'Status: Belum Selesai'}
                </span>
              </div>

              <h1
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#18221B]"
                style={{ textWrap: 'balance' }}
              >
                {currentModule.title}
              </h1>

              <p className="text-sm sm:text-base text-[#36443B] leading-relaxed">
                <strong className="font-semibold text-[#18221B]">Masalah: </strong>
                {currentModule.problemQuestion}
              </p>
            </div>

            <div className="shrink-0 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenObjectives}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0"
              >
                <Target className="w-4 h-4" aria-hidden="true" />
                <span>Tujuan Belajar</span>
              </button>
              <button
                type="button"
                onClick={() => setShowStemDeck((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#18221B] bg-[#F7F8F5] border border-[#DCE2D8] rounded-lg hover:bg-[#EDF1EB] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Pilar STEM Bagian Ini</span>
                {showStemDeck ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {showStemDeck && (
            <div className="mt-5 pt-5 border-t border-[#E2E6DF] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sains (Science)</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A584F] leading-relaxed">
                  {currentModule.stem.science}
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-800">
                  <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Teknologi (Technology)</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A584F] leading-relaxed">
                  {currentModule.stem.technology}
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                  <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Rekayasa (Engineering)</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A584F] leading-relaxed">
                  {currentModule.stem.engineering}
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-violet-800">
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Matematika (Mathematics)</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A584F] leading-relaxed">
                  {currentModule.stem.mathematics}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Interactive STEM Lab Content */}
        {children}

        {/* Bottom Navigation Bar */}
        <footer className="pt-4 border-t border-[#E2E6DF] flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#18221B] bg-white border border-[#D4DBD0] rounded-lg hover:bg-[#EEF2EC] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-800" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {!isCompleted && (
              <button
                type="button"
                onClick={() => onToggleComplete(moduleId)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Tandai Bagian Selesai</span>
              </button>
            )}

            {nextId && (
              <button
                type="button"
                onClick={() => onSelectModule(nextId)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#18221B] rounded-lg hover:bg-[#2A382F] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Lanjut ke Bagian {nextId}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </footer>
      </main>
    </div>
  );
};
