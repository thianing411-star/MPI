import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, Leaf, Sun, Droplets, Calculator, AlertCircle } from 'lucide-react';
import { ASSETS, DIAGNOSTIC_CASES, MEDICINAL_PLANTS } from '../../data/budidayaData';
import { ResilientImage } from '../ResilientImage';

interface Module1MengenalProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
}

export const Module1Mengenal: React.FC<Module1MengenalProps> = ({
  isCompleted,
  onMarkComplete,
}) => {
  const [filterPart, setFilterPart] = useState<'Semua' | 'Rimpang' | 'Daun' | 'Batang & Daun'>('Semua');
  const [selectedPlantId, setSelectedPlantId] = useState<string>(MEDICINAL_PLANTS[0].id);
  const [plotAreaM2, setPlotAreaM2] = useState<number>(4);

  // Diagnostic challenge state
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submittedChallenge, setSubmittedChallenge] = useState(false);

  const filteredPlants =
    filterPart === 'Semua'
      ? MEDICINAL_PLANTS
      : MEDICINAL_PLANTS.filter((p) => p.usedPart === filterPart);

  const activePlant =
    MEDICINAL_PLANTS.find((p) => p.id === selectedPlantId) || MEDICINAL_PLANTS[0];

  // Math calculation: recommended density per m2 based on plant type
  const densityPerM2 =
    activePlant.id === 'lengkuas'
      ? 4
      : activePlant.id === 'serai'
      ? 6
      : activePlant.id === 'jahe' || activePlant.id === 'kunyit'
      ? 9
      : 12;
  const totalSeedlingsNeeded = plotAreaM2 * densityPerM2;

  const correctCount = DIAGNOSTIC_CASES.filter(
    (c) => answers[c.id] === c.correctPlantId
  ).length;
  const allCasesAnswered = DIAGNOSTIC_CASES.every((c) => Boolean(answers[c.id]));

  const handleCheckChallenge = () => {
    setSubmittedChallenge(true);
    if (correctCount === DIAGNOSTIC_CASES.length) {
      onMarkComplete();
    }
  };

  return (
    <div className="space-y-6">
      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Interactive Botanical Explorer Stage (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#18221B]">
                Laboratorium Identifikasi Spesimen TOGA
              </h2>
              <p className="text-xs sm:text-sm text-[#526057]">
                Pilih organ pemanfaatan dan klik spesimen untuk mengamati profil Sains &amp; Rekayasa.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="flex items-center gap-1 p-1 bg-[#F2F5F0] rounded-lg self-start">
              {(['Semua', 'Rimpang', 'Daun', 'Batang & Daun'] as const).map((part) => (
                <button
                  key={part}
                  type="button"
                  onClick={() => {
                    setFilterPart(part);
                    const nextList =
                      part === 'Semua'
                        ? MEDICINAL_PLANTS
                        : MEDICINAL_PLANTS.filter((p) => p.usedPart === part);
                    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedPlantId)) {
                      setSelectedPlantId(nextList[0].id);
                    }
                  }}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    filterPart === part
                      ? 'bg-white text-[#18221B] shadow-sm'
                      : 'text-[#526057] hover:text-[#18221B]'
                  }`}
                >
                  {part}
                </button>
              ))}
            </div>
          </div>

          {/* Plant Selection Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {filteredPlants.map((plant) => {
              const isSelected = plant.id === activePlant.id;
              return (
                <button
                  key={plant.id}
                  type="button"
                  onClick={() => setSelectedPlantId(plant.id)}
                  className={`text-left p-3 rounded-lg border transition-colors ${
                    isSelected
                      ? 'bg-emerald-50/70 border-emerald-700 text-[#18221B]'
                      : 'bg-[#FAFBF9] border-[#E2E6DF] text-[#36443B] hover:border-[#BFC9BA]'
                  }`}
                >
                  <div className="text-sm font-semibold truncate">{plant.name}</div>
                  <div className="text-xs italic text-[#5E6D63] truncate">{plant.latinName}</div>
                  <div className="mt-1.5 text-[11px] font-medium text-emerald-800">
                    Organ: {plant.usedPart}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Plant Detailed View */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 pt-4 border-t border-[#E2E6DF] items-stretch">
            <div className="sm:col-span-5 rounded-lg overflow-hidden border border-[#E2E6DF] bg-[#FAFBF9] flex flex-col">
              <ResilientImage
                src={
                  activePlant.imageKey === 'jahe'
                    ? ASSETS.herbJaheKunyit
                    : ASSETS.herbLidahBuaya
                }
                alt={`Spesimen botani ${activePlant.name}`}
                fallbackTitle={activePlant.name}
                className="w-full h-44 sm:h-48 object-cover"
              />
              <div className="p-3 text-xs text-[#4A584F] bg-white border-t border-[#E2E6DF]">
                <span className="font-semibold text-[#18221B]">Perbanyakan: </span>
                {activePlant.propagation}
              </div>
            </div>

            <div className="sm:col-span-7 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#526057]">
                  <span>Organ: {activePlant.usedPart}</span>
                  <span aria-hidden="true">·</span>
                  <span>Panen: {activePlant.harvestMonths}</span>
                </div>
                <h3 className="text-xl font-bold text-[#18221B] mt-0.5">{activePlant.name}</h3>
                <p className="text-xs italic text-[#526057]">{activePlant.latinName}</p>
              </div>

              <div className="space-y-2 text-sm text-[#36443B]">
                <div className="p-2.5 bg-[#F7F8F5] rounded-lg border border-[#E2E6DF]">
                  <span className="font-semibold text-[#18221B]">Senyawa Aktif (Sains): </span>
                  {activePlant.activeCompound}
                </div>
                <p className="leading-relaxed">
                  <span className="font-semibold text-[#18221B]">Khasiat: </span>
                  {activePlant.benefit}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#FAFBF9] border border-[#E2E6DF]">
                  <Sun className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#18221B]">Cahaya</div>
                    <div className="text-[#4A584F]">{activePlant.sunlightNeed}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#FAFBF9] border border-[#E2E6DF]">
                  <Droplets className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#18221B]">Kelembapan</div>
                    <div className="text-[#4A584F]">{activePlant.moistureNeed}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mathematics Quick Calculator for Population */}
          <div className="p-4 rounded-lg bg-[#F7F8F5] border border-[#E2E6DF] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#18221B]">
                <Calculator className="w-4 h-4 text-violet-700" aria-hidden="true" />
                <span>Kalkulator Matematika: Estimasi Kebutuhan Bibit</span>
              </div>
              <span className="font-mono text-xs text-[#4A584F] tabular-nums">
                Kepadatan: {densityPerM2} bibit/m²
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div>
                <div className="flex justify-between text-xs font-medium text-[#36443B] mb-1.5">
                  <label htmlFor="plot-area-slider">Luas Zonasi Lahan Sekolah</label>
                  <span className="font-mono tabular-nums font-semibold">{plotAreaM2} m²</span>
                </div>
                <input
                  id="plot-area-slider"
                  type="range"
                  min={1}
                  max={20}
                  step={1}
                  value={plotAreaM2}
                  onChange={(e) => setPlotAreaM2(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div className="flex items-center justify-between bg-white px-4 py-2.5 rounded-lg border border-[#E2E6DF]">
                <span className="text-xs text-[#4A584F]">Total Bibit {activePlant.name}:</span>
                <span className="font-mono text-lg font-bold text-emerald-800 tabular-nums">
                  {totalSeedlingsNeeded} bibit
                </span>
              </div>
            </div>
            <p className="text-xs text-[#526057]">
              Catatan Rekayasa: {activePlant.stemNote}
            </p>
          </div>
        </div>

        {/* Right Zone: Diagnostic Problem Solving Challenge (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <Leaf className="w-4 h-4" aria-hidden="true" />
              <span>Tantangan Diagnosa Masalah</span>
            </div>
            <h2 className="text-lg font-semibold text-[#18221B]">
              Cocokkan Tanaman dengan Kondisi Lahan
            </h2>
            <p className="text-xs sm:text-sm text-[#526057]">
              Selesaikan ketiga studi kasus kebun sekolah berikut dengan benar untuk menandai bagian ini selesai.
            </p>
          </div>

          <div className="space-y-4">
            {DIAGNOSTIC_CASES.map((item, idx) => {
              const userChoice = answers[item.id];
              const isCorrect = userChoice === item.correctPlantId;
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-lg border border-[#E2E6DF] bg-[#FAFBF9] space-y-2.5"
                >
                  <div className="text-xs font-medium text-[#526057]">
                    Kasus {idx + 1} · {item.conditionHint}
                  </div>
                  <p className="text-sm text-[#18221B] leading-relaxed">{item.scenario}</p>
                  <div className="space-y-1.5 pt-1">
                    {item.options.map((opt) => {
                      const selected = userChoice === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, [item.id]: opt.id }));
                            setSubmittedChallenge(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-md text-xs sm:text-sm font-medium border transition-colors ${
                            selected
                              ? 'bg-emerald-700 text-white border-emerald-700'
                              : 'bg-white text-[#36443B] border-[#DCE2D8] hover:border-emerald-600'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  {submittedChallenge && (
                    <div
                      className={`mt-2 p-2.5 rounded-md text-xs flex items-start gap-2 ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                          : 'bg-amber-50 text-amber-900 border border-amber-200'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div>
                        <span className="font-semibold">
                          {isCorrect ? 'Tepat! ' : 'Kurang tepat. '}
                        </span>
                        {isCorrect
                          ? item.explanation
                          : 'Periksa kembali kebutuhan cahaya, air, dan senyawa aktif pada spesimen di sebelah kiri.'}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2 space-y-3">
            <button
              type="button"
              disabled={!allCasesAnswered}
              onClick={handleCheckChallenge}
              className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:bg-[#BFC9BA] disabled:cursor-not-allowed transition-colors"
            >
              Periksa Jawaban Diagnosa ({Object.keys(answers).length}/{DIAGNOSTIC_CASES.length})
            </button>

            {isCompleted && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-xs sm:text-sm text-emerald-900 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Bagian 1 selesai. Tanda centang sudah tercatat di Beranda.</span>
              </div>
            )}

            {submittedChallenge && correctCount < DIAGNOSTIC_CASES.length && (
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 flex items-center gap-2 text-xs text-amber-900">
                <HelpCircle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                <span>
                  Skor saat ini {correctCount}/{DIAGNOSTIC_CASES.length}. Perbaiki pilihan yang masih kurang tepat.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
