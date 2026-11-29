import React, { useEffect, useRef } from 'react';
import { ArrowRight, Target, X } from 'lucide-react';
import { ProblemModuleInfo } from '../types/mpi';

interface LearningObjectiveModalProps {
  module: ProblemModuleInfo;
  isOpen: boolean;
  onClose: () => void;
}

export const LearningObjectiveModal: React.FC<LearningObjectiveModalProps> = ({
  module,
  isOpen,
  onClose,
}) => {
  const startButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    startButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18221B]/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-objective-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white border border-[#DCE2D8] rounded-xl shadow-xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-[#E2E6DF]">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#526057]">
              <span className="inline-flex items-center gap-1.5 text-emerald-800 font-semibold">
                <Target className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tujuan Pembelajaran</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>{module.stemFocus}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{module.estimatedMinutes} menit</span>
            </div>
            <h2
              id="modal-objective-title"
              className="text-xl sm:text-2xl font-bold text-[#18221B] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {module.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela tujuan pembelajaran"
            className="p-1.5 rounded-lg text-[#526057] hover:text-[#18221B] hover:bg-[#F2F5F0] transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="px-6 py-5 space-y-5">
          <p className="text-sm text-[#36443B] leading-relaxed">
            Sebelum memulai simulasi, pahami target belajar berikut agar langkah pemecahan masalahmu lebih terarah:
          </p>

          <ol className="space-y-3">
            {module.learningObjectives.map((objective, index) => (
              <li
                key={index}
                className="flex items-start gap-3 p-3 rounded-lg bg-[#F7F8F5] border border-[#E2E6DF]"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-700 text-white font-mono text-xs font-semibold tabular-nums shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <span className="text-sm text-[#18221B] leading-relaxed">
                  {objective}
                </span>
              </li>
            ))}
          </ol>

          <div className="text-xs text-[#526057] leading-relaxed">
            <strong className="font-semibold text-[#18221B]">Fokus Masalah: </strong>
            {module.problemQuestion}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#FAFBF9] border-t border-[#E2E6DF] flex items-center justify-end gap-3">
          <button
            ref={startButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-700"
          >
            <span>Mulai Materi</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
