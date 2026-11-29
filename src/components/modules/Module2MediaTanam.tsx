import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, Layers, Calculator, Check } from 'lucide-react';
import { ASSETS } from '../../data/budidayaData';
import { ResilientImage } from '../ResilientImage';

interface Module2MediaTanamProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
}

export const Module2MediaTanam: React.FC<Module2MediaTanamProps> = ({
  isCompleted,
  onMarkComplete,
}) => {
  // Ratio parts (1 to 5 parts each)
  const [soilParts, setSoilParts] = useState<number>(3);
  const [compostParts, setCompostParts] = useState<number>(1);
  const [huskParts, setHuskParts] = useState<number>(1);
  const [hasDrainageGravel, setHasDrainageGravel] = useState<boolean>(false);

  // Cylinder Polybag Math Calculator
  const [diameterCm, setDiameterCm] = useState<number>(30);
  const [heightCm, setHeightCm] = useState<number>(35);
  const [polybagCount, setPolybagCount] = useState<number>(10);

  const totalParts = soilParts + compostParts + huskParts;
  const soilPct = Math.round((soilParts / totalParts) * 100);
  const compostPct = Math.round((compostParts / totalParts) * 100);
  const huskPct = 100 - soilPct - compostPct;

  // Scientific soil model calculations
  const basePorosity = Math.round(
    soilPct * 0.25 + compostPct * 0.65 + huskPct * 0.95 + (hasDrainageGravel ? 10 : 0)
  );
  const porosity = Math.min(95, Math.max(20, basePorosity));

  const estimatedPh = Number(
    (5.5 + (compostPct / 100) * 1.1 + (huskPct / 100) * 1.4).toFixed(1)
  );
  const nutrientScore = Math.min(
    100,
    Math.round(soilPct * 0.45 + compostPct * 1.45 + huskPct * 0.55)
  );

  // Ideal conditions for rhizome/medicinal herbs: Porosity 55-75%, pH 6.0-7.0, Nutrient >= 68%, Drainage active
  const isPorosityIdeal = porosity >= 55 && porosity <= 75;
  const isPhIdeal = estimatedPh >= 6.0 && estimatedPh <= 7.0;
  const isNutrientIdeal = nutrientScore >= 68;
  const isAllOptimal = isPorosityIdeal && isPhIdeal && isNutrientIdeal && hasDrainageGravel;

  // Math: V = pi * r^2 * h (cm3 -> liters = /1000)
  const radiusCm = diameterCm / 2;
  const singleVolumeCm3 = Math.PI * radiusCm * radiusCm * heightCm;
  const singleVolumeLiters = singleVolumeCm3 / 1000;
  const totalVolumeLiters = singleVolumeLiters * polybagCount;

  const litersSoil = (totalVolumeLiters * soilParts) / totalParts;
  const litersCompost = (totalVolumeLiters * compostParts) / totalParts;
  const litersHusk = (totalVolumeLiters * huskParts) / totalParts;

  const applyPreset = (s: number, c: number, h: number, gravel: boolean) => {
    setSoilParts(s);
    setCompostParts(c);
    setHuskParts(h);
    setHasDrainageGravel(gravel);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Interactive Polybag Cross-Section Simulation (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#18221B]">
                Simulasi Penampang &amp; Sifat Fisika Media Tanam
              </h2>
              <p className="text-xs sm:text-sm text-[#526057]">
                Ubah rasio komponen pada panel kanan untuk mengamati perubahan porositas, pH, dan aerasi akar.
              </p>
            </div>
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold ${
                isAllOptimal
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border border-amber-200'
              }`}
            >
              {isAllOptimal ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>KONDISI OPTIMAL</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>PERLU PENYESUAIAN</span>
                </>
              )}
            </div>
          </div>

          {/* Dynamic SVG Cross-Section + Reference Diagram */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
            <div className="sm:col-span-7 bg-[#FAFBF9] border border-[#E2E6DF] rounded-lg p-4 flex flex-col items-center justify-center">
              <svg
                viewBox="0 0 320 260"
                className="w-full max-w-[300px] h-auto"
                role="img"
                aria-label="Diagram penampang dinamis komposisi media tanam polybag"
              >
                {/* Polybag silhouette */}
                <defs>
                  <clipPath id="potClip">
                    <path d="M 65 55 L 255 55 L 235 235 Q 234 242 225 242 L 95 242 Q 86 242 85 235 Z" />
                  </clipPath>
                </defs>

                {/* Sprouting Medicinal Plant */}
                <path
                  d="M 160 58 C 160 32 145 20 130 16 C 142 28 152 38 156 58 Z"
                  fill="#15803D"
                />
                <path
                  d="M 160 58 C 160 25 178 14 195 12 C 180 26 168 38 164 58 Z"
                  fill="#166534"
                />
                <path
                  d="M 160 58 L 160 22"
                  stroke="#14532D"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Soil Layers Clipped inside Polybag */}
                <g clipPath="url(#potClip)">
                  {(() => {
                    const totalH = 187;
                    const gravelH = hasDrainageGravel ? 24 : 0;
                    const mediaH = totalH - gravelH;
                    const topSoilH = (soilPct / 100) * mediaH;
                    const compostH = (compostPct / 100) * mediaH;
                    const huskH = mediaH - topSoilH - compostH;

                    const ySoil = 55;
                    const yCompost = ySoil + topSoilH;
                    const yHusk = yCompost + compostH;
                    const yGravel = yHusk + huskH;

                    return (
                      <>
                        <rect x="60" y={ySoil} width="200" height={topSoilH + 1} fill="#6B4F35" />
                        <rect x="60" y={yCompost} width="200" height={compostH + 1} fill="#463222" />
                        <rect x="60" y={yHusk} width="200" height={huskH + 1} fill="#252826" />
                        {hasDrainageGravel && (
                          <g>
                            <rect x="60" y={yGravel} width="200" height={gravelH + 2} fill="#9CA3AF" />
                            <circle cx="105" cy={yGravel + 12} r="5" fill="#6B7280" />
                            <circle cx="130" cy={yGravel + 14} r="6" fill="#D1D5DB" />
                            <circle cx="155" cy={yGravel + 10} r="5" fill="#6B7280" />
                            <circle cx="180" cy={yGravel + 15} r="6" fill="#D1D5DB" />
                            <circle cx="205" cy={yGravel + 11} r="5" fill="#6B7280" />
                          </g>
                        )}
                      </>
                    );
                  })()}
                </g>

                {/* Polybag Outline */}
                <path
                  d="M 65 55 L 255 55 L 235 235 Q 234 242 225 242 L 95 242 Q 86 242 85 235 Z"
                  fill="none"
                  stroke="#36443B"
                  strokeWidth="2.5"
                />

                {/* Root visualization */}
                <path
                  d="M 160 58 Q 152 82 135 102 M 160 58 Q 168 88 184 108 M 160 64 Q 158 95 154 118"
                  fill="none"
                  stroke="#D6D3C9"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Legend Badges inside SVG */}
                <text x="160" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">
                  Tanah Gembur ({soilPct}%)
                </text>
                {compostPct >= 14 && (
                  <text
                    x="160"
                    y={55 + ((soilPct + compostPct / 2) / 100) * (hasDrainageGravel ? 163 : 187)}
                    textAnchor="middle"
                    fill="#FDE68A"
                    fontSize="10"
                    fontWeight="600"
                  >
                    Kompos ({compostPct}%)
                  </text>
                )}
                {huskPct >= 14 && (
                  <text
                    x="160"
                    y={
                      55 +
                      ((soilPct + compostPct + huskPct / 2) / 100) *
                        (hasDrainageGravel ? 163 : 187)
                    }
                    textAnchor="middle"
                    fill="#E5E7EB"
                    fontSize="10"
                    fontWeight="600"
                  >
                    Sekam Bakar ({huskPct}%)
                  </text>
                )}
              </svg>
              <div className="mt-2 text-xs text-[#526057] text-center">
                Rasio campuran saat ini:{' '}
                <span className="font-mono font-semibold text-[#18221B] tabular-nums">
                  {soilParts} : {compostParts} : {huskParts}
                </span>
              </div>
            </div>

            <div className="sm:col-span-5 rounded-lg overflow-hidden border border-[#E2E6DF] bg-white flex flex-col">
              <ResilientImage
                src={ASSETS.soilLayers}
                alt="Ilustrasi penampang lapisan media tanam ideal pada pot"
                fallbackTitle="Penampang Lapisan Media Tanam"
                className="w-full h-44 sm:h-48 object-cover"
              />
              <div className="p-3 text-xs text-[#4A584F] space-y-1">
                <div className="font-semibold text-[#18221B]">Rekayasa Drainase</div>
                <p>
                  Sekam bakar menciptakan rongga udara agar akar rimpang mendapat oksigen, sedangkan lapisan kerikil di dasar mencegah genangan.
                </p>
              </div>
            </div>
          </div>

          {/* Real-Time Soil Telemetry Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded-lg bg-[#F7F8F5] border border-[#E2E6DF]">
              <div className="flex items-center justify-between text-xs text-[#526057]">
                <span>Porositas &amp; Aerasi</span>
                <span className="font-mono font-semibold text-[#18221B] tabular-nums">
                  {porosity}%
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-[#DCE2D8] overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    isPorosityIdeal ? 'bg-emerald-600' : 'bg-amber-500'
                  }`}
                  style={{ width: `${porosity}%` }}
                />
              </div>
              <div className="mt-1.5 text-[11px] font-medium text-[#36443B]">
                {isPorosityIdeal
                  ? '● IDEAL (Target: 55%–75%)'
                  : porosity < 55
                  ? '▲ TERLALU PADAT (Tambah sekam)'
                  : '▲ TERLALU POROS (Tambah tanah)'}
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#F7F8F5] border border-[#E2E6DF]">
              <div className="flex items-center justify-between text-xs text-[#526057]">
                <span>pH Tanah Estimasi</span>
                <span className="font-mono font-semibold text-[#18221B] tabular-nums">
                  pH {estimatedPh}
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-[#DCE2D8] overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    isPhIdeal ? 'bg-emerald-600' : 'bg-amber-500'
                  }`}
                  style={{ width: `${Math.min(100, (estimatedPh / 8.5) * 100)}%` }}
                />
              </div>
              <div className="mt-1.5 text-[11px] font-medium text-[#36443B]">
                {isPhIdeal ? '● NETRAL IDEAL (6,0–7,0)' : '▲ PERLU PENYETARAAN pH'}
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#F7F8F5] border border-[#E2E6DF]">
              <div className="flex items-center justify-between text-xs text-[#526057]">
                <span>Kandungan Hara</span>
                <span className="font-mono font-semibold text-[#18221B] tabular-nums">
                  {nutrientScore}%
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-[#DCE2D8] overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    isNutrientIdeal ? 'bg-emerald-600' : 'bg-amber-500'
                  }`}
                  style={{ width: `${nutrientScore}%` }}
                />
              </div>
              <div className="mt-1.5 text-[11px] font-medium text-[#36443B]">
                {isNutrientIdeal
                  ? '● SUBUR (Target: ≥ 68%)'
                  : '▲ KURANG HARA (Tambah kompos)'}
              </div>
            </div>
          </div>
        </div>

        {/* Right Zone: Control Deck & Polybag Volume Calculator (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Mixing Sliders */}
          <div className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <h2 className="text-base font-semibold text-[#18221B]">
                  Panel Racikan Media Tanam
                </h2>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => applyPreset(4, 1, 0, false)}
                className="px-2.5 py-1 text-xs font-medium rounded-md bg-[#F2F5F0] text-[#36443B] hover:bg-[#E4EAE0]"
              >
                Tanah Pekarangan Padat
              </button>
              <button
                type="button"
                onClick={() => applyPreset(1, 1, 1, true)}
                className="px-2.5 py-1 text-xs font-medium rounded-md bg-[#F2F5F0] text-[#36443B] hover:bg-[#E4EAE0]"
              >
                Rasio Standar 1:1:1
              </button>
              <button
                type="button"
                onClick={() => applyPreset(2, 1, 1, true)}
                className="px-2.5 py-1 text-xs font-medium rounded-md bg-[#F2F5F0] text-[#36443B] hover:bg-[#E4EAE0]"
              >
                Rasio Rimpang 2:1:1
              </button>
            </div>

            <div className="space-y-3.5 pt-1">
              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <label htmlFor="soil-slider">Tanah Gembur (Topsoil)</label>
                  <span className="font-mono tabular-nums">
                    {soilParts} bagian ({soilPct}%)
                  </span>
                </div>
                <input
                  id="soil-slider"
                  type="range"
                  min={1}
                  max={5}
                  value={soilParts}
                  onChange={(e) => setSoilParts(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <label htmlFor="compost-slider">Kompos / Pupuk Kandang Matang</label>
                  <span className="font-mono tabular-nums">
                    {compostParts} bagian ({compostPct}%)
                  </span>
                </div>
                <input
                  id="compost-slider"
                  type="range"
                  min={0}
                  max={5}
                  value={compostParts}
                  onChange={(e) => setCompostParts(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <label htmlFor="husk-slider">Sekam Bakar / Arang Sekam</label>
                  <span className="font-mono tabular-nums">
                    {huskParts} bagian ({huskPct}%)
                  </span>
                </div>
                <input
                  id="husk-slider"
                  type="range"
                  min={0}
                  max={5}
                  value={huskParts}
                  onChange={(e) => setHuskParts(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <label className="flex items-center gap-3 p-3 rounded-lg bg-[#FAFBF9] border border-[#E2E6DF] cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasDrainageGravel}
                  onChange={(e) => setHasDrainageGravel(e.target.checked)}
                  className="w-4 h-4 accent-emerald-700 rounded"
                />
                <span className="text-xs sm:text-sm font-medium text-[#18221B]">
                  Pasang lapisan kerikil/pecahan genteng di dasar polybag (Rekayasa Drainase)
                </span>
              </label>
            </div>

            <button
              type="button"
              disabled={!isAllOptimal}
              onClick={onMarkComplete}
              className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:bg-[#BFC9BA] disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>
                {isCompleted
                  ? 'Racikan Ideal Tersimpan (Selesai)'
                  : isAllOptimal
                  ? 'Simpan Racikan Ideal & Tandai Selesai'
                  : 'Capai Kondisi Optimal untuk Menyelesaikan'}
              </span>
            </button>
          </div>

          {/* Mathematics Polybag Volume Calculator */}
          <div className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Calculator className="w-4 h-4 text-violet-700" aria-hidden="true" />
              <h3 className="text-base font-semibold text-[#18221B]">
                Kalkulator Volume Silinder Polybag
              </h3>
            </div>
            <p className="text-xs text-[#526057]">
              Rumus Matematika:{' '}
              <span className="font-mono text-[#18221B]">V = π × r² × t</span> (1.000 cm³ = 1 Liter)
            </p>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label htmlFor="diam-input" className="block text-[11px] font-medium text-[#4A584F] mb-1">
                  Diameter (cm)
                </label>
                <input
                  id="diam-input"
                  type="number"
                  min={15}
                  max={60}
                  value={diameterCm}
                  onChange={(e) => setDiameterCm(Math.max(10, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-sm font-mono tabular-nums rounded-md border border-[#D4DBD0] bg-[#FAFBF9]"
                />
              </div>
              <div>
                <label htmlFor="height-input" className="block text-[11px] font-medium text-[#4A584F] mb-1">
                  Tinggi (cm)
                </label>
                <input
                  id="height-input"
                  type="number"
                  min={15}
                  max={60}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Math.max(10, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-sm font-mono tabular-nums rounded-md border border-[#D4DBD0] bg-[#FAFBF9]"
                />
              </div>
              <div>
                <label htmlFor="count-input" className="block text-[11px] font-medium text-[#4A584F] mb-1">
                  Jumlah Polybag
                </label>
                <input
                  id="count-input"
                  type="number"
                  min={1}
                  max={100}
                  value={polybagCount}
                  onChange={(e) => setPolybagCount(Math.max(1, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-sm font-mono tabular-nums rounded-md border border-[#D4DBD0] bg-[#FAFBF9]"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#F7F8F5] border border-[#E2E6DF] space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#4A584F]">Volume 1 polybag (r = {radiusCm} cm):</span>
                <span className="font-mono font-semibold text-[#18221B] tabular-nums">
                  {singleVolumeLiters.toFixed(1)} L
                </span>
              </div>
              <div className="flex justify-between border-b border-[#E2E6DF] pb-2">
                <span className="text-[#4A584F]">Total kebutuhan ({polybagCount} polybag):</span>
                <span className="font-mono font-bold text-emerald-800 tabular-nums">
                  {totalVolumeLiters.toFixed(1)} L
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                <div className="bg-white p-2 rounded border border-[#E2E6DF]">
                  <div className="text-[11px] text-[#526057]">Tanah</div>
                  <div className="font-mono font-semibold text-[#18221B] tabular-nums">
                    {litersSoil.toFixed(1)} L
                  </div>
                </div>
                <div className="bg-white p-2 rounded border border-[#E2E6DF]">
                  <div className="text-[11px] text-[#526057]">Kompos</div>
                  <div className="font-mono font-semibold text-[#18221B] tabular-nums">
                    {litersCompost.toFixed(1)} L
                  </div>
                </div>
                <div className="bg-white p-2 rounded border border-[#E2E6DF]">
                  <div className="text-[11px] text-[#526057]">Sekam</div>
                  <div className="font-mono font-semibold text-[#18221B] tabular-nums">
                    {litersHusk.toFixed(1)} L
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
