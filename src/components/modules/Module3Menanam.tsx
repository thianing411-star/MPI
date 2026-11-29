import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, Grid, ArrowUp, ArrowDown, Sprout } from 'lucide-react';

interface Module3MenanamProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
}

type PropagationType = 'rimpang' | 'setek' | 'anakan';

const PROPAGATION_RULES: Record<
  PropagationType,
  {
    label: string;
    example: string;
    idealSpacingMin: number;
    idealSpacingMax: number;
    idealDepthMin: number;
    idealDepthMax: number;
    budInstruction: string;
  }
> = {
  rimpang: {
    label: 'Rimpang',
    example: 'Jahe, Kunyit, Lengkuas',
    idealSpacingMin: 25,
    idealSpacingMax: 35,
    idealDepthMin: 5,
    idealDepthMax: 8,
    budInstruction: 'Mata tunas menghadap ke atas agar kecambah menembus tanah lebih cepat.',
  },
  setek: {
    label: 'Setek Batang',
    example: 'Daun Sirih, Kumis Kucing',
    idealSpacingMin: 20,
    idealSpacingMax: 30,
    idealDepthMin: 6,
    idealDepthMax: 10,
    budInstruction: 'Minimal 2 ruas buku batang tertanam di tanah dengan posisi miring 45° atau tegak.',
  },
  anakan: {
    label: 'Anakan / Tunas',
    example: 'Lidah Buaya, Serai Wangi',
    idealSpacingMin: 30,
    idealSpacingMax: 45,
    idealDepthMin: 5,
    idealDepthMax: 9,
    budInstruction: 'Pangkal akar tertutup rata tanpa menimbun titik tumbuh pucuk daun muda.',
  },
};

export const Module3Menanam: React.FC<Module3MenanamProps> = ({
  isCompleted,
  onMarkComplete,
}) => {
  const [propType, setPropType] = useState<PropagationType>('rimpang');
  const [bedLengthCm, setBedLengthCm] = useState<number>(200);
  const [bedWidthCm, setBedWidthCm] = useState<number>(100);
  const [spacingCm, setSpacingCm] = useState<number>(25);
  const [depthCm, setDepthCm] = useState<number>(6);
  const [budFacingUp, setBudFacingUp] = useState<boolean>(true);
  const [plantingStepsDone, setPlantingStepsDone] = useState<number[]>([]);

  const rule = PROPAGATION_RULES[propType];

  // Math: Calculate rows and columns inside bed with 10cm edge margin
  const margin = 10;
  const usableLength = Math.max(0, bedLengthCm - margin * 2);
  const usableWidth = Math.max(0, bedWidthCm - margin * 2);
  const cols = Math.max(1, Math.floor(usableLength / spacingCm) + 1);
  const rows = Math.max(1, Math.floor(usableWidth / spacingCm) + 1);
  const totalPlants = cols * rows;
  const areaM2 = (bedLengthCm * bedWidthCm) / 10000;
  const densityPerM2 = (totalPlants / areaM2).toFixed(1);

  const isSpacingIdeal =
    spacingCm >= rule.idealSpacingMin && spacingCm <= rule.idealSpacingMax;
  const isDepthIdeal = depthCm >= rule.idealDepthMin && depthCm <= rule.idealDepthMax;
  const isConfigOptimal = isSpacingIdeal && isDepthIdeal && budFacingUp;

  const toggleStep = (stepNum: number) => {
    setPlantingStepsDone((prev) =>
      prev.includes(stepNum) ? prev : [...prev, stepNum].sort()
    );
  };

  const canComplete = isConfigOptimal && plantingStepsDone.length === 3;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Garden Bed Grid + Depth Cross-Section SVG (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#18221B]">
                Desain Tata Letak Bedengan &amp; Kedalaman Lubang Tanam
              </h2>
              <p className="text-xs sm:text-sm text-[#526057]">
                Amati kepadatan populasi bibit secara tampak atas dan posisi tunas pada penampang tanah.
              </p>
            </div>
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold ${
                isConfigOptimal
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border border-amber-200'
              }`}
            >
              {isConfigOptimal ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GEOMETRI OPTIMAL</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>SESUAIKAN JARAK / KEDALAMAN</span>
                </>
              )}
            </div>
          </div>

          {/* Top-down Bedengan SVG Grid */}
          <div className="bg-[#FAFBF9] border border-[#E2E6DF] rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-[#4A584F]">
              <span className="font-semibold text-[#18221B]">
                Denah Tampak Atas Bedengan ({bedLengthCm} cm × {bedWidthCm} cm)
              </span>
              <span className="font-mono tabular-nums">
                {cols} kolom × {rows} baris = <strong className="text-emerald-800">{totalPlants} bibit</strong>
              </span>
            </div>

            <div className="w-full flex justify-center overflow-x-auto">
              <svg
                viewBox="0 0 360 190"
                className="w-full max-w-[460px] h-auto"
                role="img"
                aria-label={`Denah bedengan berisi ${cols} kolom kali ${rows} baris tanaman`}
              >
                {/* Soil Bed Rectangle */}
                <rect
                  x="20"
                  y="15"
                  width="320"
                  height="155"
                  rx="8"
                  fill="#6B4F35"
                  stroke="#3F2E1E"
                  strokeWidth="3"
                />
                {/* Inner Margin Guide */}
                <rect
                  x="34"
                  y="29"
                  width="292"
                  height="127"
                  fill="none"
                  stroke="#9C7E63"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
                {/* Plant Positions */}
                {Array.from({ length: Math.min(rows, 8) }).map((_, rIdx) =>
                  Array.from({ length: Math.min(cols, 12) }).map((__, cIdx) => {
                    const cx =
                      cols === 1 ? 180 : 42 + (cIdx / (Math.min(cols, 12) - 1)) * 276;
                    const cy =
                      rows === 1 ? 92 : 38 + (rIdx / (Math.min(rows, 8) - 1)) * 108;
                    const radius = isSpacingIdeal ? 8 : spacingCm < rule.idealSpacingMin ? 10 : 6;
                    return (
                      <g key={`${rIdx}-${cIdx}`}>
                        {/* Root competition halo */}
                        <circle
                          cx={cx}
                          cy={cy}
                          r={radius + 4}
                          fill={
                            spacingCm < rule.idealSpacingMin
                              ? 'rgba(220, 38, 38, 0.28)'
                              : 'rgba(21, 128, 61, 0.25)'
                          }
                        />
                        <circle
                          cx={cx}
                          cy={cy}
                          r={radius}
                          fill={
                            spacingCm < rule.idealSpacingMin ? '#F59E0B' : '#22C55E'
                          }
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                      </g>
                    );
                  })
                )}
                <text x="180" y="185" textAnchor="middle" fill="#4A584F" fontSize="11" fontWeight="500">
                  Jarak Tanam: {spacingCm} cm · Luas: {areaM2.toFixed(2)} m² · Kepadatan: {densityPerM2} bibit/m²
                </text>
              </svg>
            </div>
          </div>

          {/* Side Cross-Section Depth & Bud Orientation SVG */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <div className="bg-[#FAFBF9] border border-[#E2E6DF] rounded-lg p-4 flex flex-col justify-between">
              <div className="text-xs font-semibold text-[#18221B] mb-2">
                Penampang Kedalaman Lubang Tanam ({depthCm} cm)
              </div>
              <svg
                viewBox="0 0 240 130"
                className="w-full h-auto"
                role="img"
                aria-label={`Penampang kedalaman tanam ${depthCm} sentimeter`}
              >
                {/* Sky */}
                <rect x="0" y="0" width="240" height="45" fill="#EFF6FF" />
                {/* Soil */}
                <rect x="0" y="45" width="240" height="85" fill="#6B4F35" />
                {/* Planting Hole */}
                <rect
                  x="95"
                  y="45"
                  width="50"
                  height={Math.min(72, depthCm * 4.5)}
                  fill="#4B3624"
                  stroke="#A8896D"
                  strokeWidth="1"
                />
                {/* Depth Ruler */}
                <line
                  x1="75"
                  y1="45"
                  x2="75"
                  y2={45 + Math.min(72, depthCm * 4.5)}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <text
                  x="68"
                  y={48 + Math.min(72, depthCm * 4.5) / 2}
                  textAnchor="end"
                  fill="#FFFFFF"
                  fontSize="10"
                  fontWeight="600"
                >
                  {depthCm} cm
                </text>

                {/* Seed / Rhizome Graphic */}
                {(() => {
                  const baseY = 45 + Math.min(72, depthCm * 4.5) - 10;
                  return (
                    <g>
                      <ellipse cx="120" cy={baseY} rx="14" ry="7" fill="#D97706" />
                      {budFacingUp ? (
                        <path
                          d={`M 120 ${baseY - 6} L 120 ${baseY - 22} L 126 ${baseY - 14} Z`}
                          fill="#22C55E"
                        />
                      ) : (
                        <path
                          d={`M 120 ${baseY + 6} L 120 ${baseY + 20} L 126 ${baseY + 12} Z`}
                          fill="#EF4444"
                        />
                      )}
                    </g>
                  );
                })()}
              </svg>
              <div className="text-[11px] text-[#4A584F] mt-2">
                {isDepthIdeal
                  ? `● Kedalaman ideal (${rule.idealDepthMin}–${rule.idealDepthMax} cm).`
                  : depthCm < rule.idealDepthMin
                  ? '▲ Terlalu dangkal: bibit mudah goyah dan kekeringan.'
                  : '▲ Terlalu dalam: tunas sulit menembus permukaan tanah.'}
              </div>
            </div>

            {/* Interactive STEM Feedback Box */}
            <div className="bg-[#FAFBF9] border border-[#E2E6DF] rounded-lg p-4 flex flex-col justify-between space-y-3">
              <div>
                <div className="text-xs font-semibold text-[#18221B] mb-1">
                  Analisis Rekayasa &amp; Biologi ({rule.label})
                </div>
                <p className="text-xs text-[#4A584F] leading-relaxed">
                  Contoh tanaman: <strong className="text-[#18221B]">{rule.example}</strong>.{' '}
                  {rule.budInstruction}
                </p>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between py-1 border-b border-[#E2E6DF]">
                  <span className="text-[#526057]">Target Jarak Tanam:</span>
                  <span className="font-mono font-semibold tabular-nums text-[#18221B]">
                    {rule.idealSpacingMin}–{rule.idealSpacingMax} cm
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E2E6DF]">
                  <span className="text-[#526057]">Target Kedalaman:</span>
                  <span className="font-mono font-semibold tabular-nums text-[#18221B]">
                    {rule.idealDepthMin}–{rule.idealDepthMax} cm
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#526057]">Posisi Mata Tunas:</span>
                  <span
                    className={`font-semibold ${
                      budFacingUp ? 'text-emerald-800' : 'text-red-700'
                    }`}
                  >
                    {budFacingUp ? 'Menghadap Atas (Benar)' : 'Terbalik (Salah)'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Zone: Controls & Sequential Planting Steps (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Grid className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[#18221B]">
                Parameter Penanaman
              </h2>
            </div>

            {/* Propagation Segmented Control */}
            <div>
              <div className="text-xs font-medium text-[#4A584F] mb-1.5">
                Pilih Teknik Perbanyakan
              </div>
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#F2F5F0] rounded-lg">
                {(Object.keys(PROPAGATION_RULES) as PropagationType[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPropType(key)}
                    className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate ${
                      propType === key
                        ? 'bg-white text-[#18221B] shadow-sm'
                        : 'text-[#526057] hover:text-[#18221B]'
                    }`}
                  >
                    {PROPAGATION_RULES[key].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <label htmlFor="bed-length">Panjang Bedengan</label>
                  <span className="font-mono tabular-nums">{bedLengthCm} cm</span>
                </div>
                <input
                  id="bed-length"
                  type="range"
                  min={100}
                  max={300}
                  step={20}
                  value={bedLengthCm}
                  onChange={(e) => setBedLengthCm(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <label htmlFor="bed-width">Lebar Bedengan</label>
                  <span className="font-mono tabular-nums">{bedWidthCm} cm</span>
                </div>
                <input
                  id="bed-width"
                  type="range"
                  min={60}
                  max={140}
                  step={10}
                  value={bedWidthCm}
                  onChange={(e) => setBedWidthCm(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <label htmlFor="spacing-slider">Jarak Tanam Antar Bibit</label>
                  <span className="font-mono tabular-nums">{spacingCm} cm</span>
                </div>
                <input
                  id="spacing-slider"
                  type="range"
                  min={15}
                  max={50}
                  step={5}
                  value={spacingCm}
                  onChange={(e) => setSpacingCm(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <label htmlFor="depth-slider">Kedalaman Lubang Tanam</label>
                  <span className="font-mono tabular-nums">{depthCm} cm</span>
                </div>
                <input
                  id="depth-slider"
                  type="range"
                  min={2}
                  max={15}
                  step={1}
                  value={depthCm}
                  onChange={(e) => setDepthCm(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {/* Bud Orientation Toggle */}
            <div>
              <div className="text-xs font-medium text-[#4A584F] mb-1.5">
                Orientasi Peletakan Bibit / Mata Tunas
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setBudFacingUp(true)}
                  className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium border transition-colors ${
                    budFacingUp
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-white text-[#36443B] border-[#D4DBD0]'
                  }`}
                >
                  <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Menghadap Atas</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBudFacingUp(false)}
                  className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium border transition-colors ${
                    !budFacingUp
                      ? 'bg-amber-700 text-white border-amber-700'
                      : 'bg-white text-[#36443B] border-[#D4DBD0]'
                  }`}
                >
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Terbalik / Asal</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sequential Planting Execution */}
          <div className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Sprout className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              <h3 className="text-base font-semibold text-[#18221B]">
                Urutan Praktik Penanaman
              </h3>
            </div>
            <p className="text-xs text-[#526057]">
              Pastikan geometri optimal, lalu jalankan ketiga langkah tanam berurutan.
            </p>

            <div className="space-y-2">
              {[
                {
                  num: 1,
                  label: '1. Buat lubang tanam menggunakan tugal sesuai kedalaman ideal',
                },
                {
                  num: 2,
                  label: '2. Letakkan bibit dengan posisi mata tunas menghadap ke atas',
                },
                {
                  num: 3,
                  label: '3. Tutup tanah tipis tanpa memadatkan lalu siram secukupnya',
                },
              ].map((step) => {
                const done = plantingStepsDone.includes(step.num);
                const enabled = step.num === 1 || plantingStepsDone.includes(step.num - 1);
                return (
                  <button
                    key={step.num}
                    type="button"
                    disabled={!enabled}
                    onClick={() => toggleStep(step.num)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs font-medium flex items-center justify-between gap-2 transition-colors ${
                      done
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : enabled
                        ? 'bg-[#FAFBF9] border-[#D4DBD0] text-[#18221B] hover:border-emerald-600'
                        : 'bg-[#F3F4F1] border-[#E2E6DF] text-[#8E9B92] cursor-not-allowed'
                    }`}
                  >
                    <span>{step.label}</span>
                    {done && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={!canComplete}
              onClick={onMarkComplete}
              className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:bg-[#BFC9BA] disabled:cursor-not-allowed transition-colors"
            >
              {isCompleted
                ? 'Bagian 3 Sudah Selesai'
                : canComplete
                ? 'Selesaikan Praktik Menanam'
                : 'Lengkapi Geometri Optimal & 3 Langkah'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
