import React, { useState } from 'react';
import { CheckCircle2, Thermometer, Calculator, Award, AlertTriangle } from 'lucide-react';
import { ASSETS } from '../../data/budidayaData';
import { ResilientImage } from '../ResilientImage';

interface Module5MemanenProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
}

type DryingMethod = 'shade' | 'oven45' | 'sun65';

const DRYING_METHODS: Record<
  DryingMethod,
  {
    label: string;
    tempLabel: string;
    retentionFactor: number;
    dryRatio: number;
    qualityText: string;
    isRecommended: boolean;
  }
> = {
  shade: {
    label: 'Angin-angin / Teduh',
    tempLabel: '28°C–32°C',
    retentionFactor: 0.96,
    dryRatio: 0.24,
    qualityText: 'Senyawa atsiri & warna alami terjaga sangat baik.',
    isRecommended: true,
  },
  oven45: {
    label: 'Oven Suhu Terkontrol',
    tempLabel: '45°C',
    retentionFactor: 0.92,
    dryRatio: 0.22,
    qualityText: 'Higienis, bebas debu/jamur, kadar air cepat stabil (<10%).',
    isRecommended: true,
  },
  sun65: {
    label: 'Jemur Terik Langsung',
    tempLabel: '>60°C',
    retentionFactor: 0.62,
    dryRatio: 0.2,
    qualityText: 'Suhu terlalu tinggi & sinar UV menguapkan minyak atsiri dan merusak zat aktif.',
    isRecommended: false,
  },
};

export const Module5Memanen: React.FC<Module5MemanenProps> = ({
  isCompleted,
  onMarkComplete,
}) => {
  const [harvestMonth, setHarvestMonth] = useState<number>(8);
  const [dryingMethod, setDryingMethod] = useState<DryingMethod>('oven45');
  const [freshWeightGram, setFreshWeightGram] = useState<number>(2000);
  const [pricePerPack50g, setPricePerPack50g] = useState<number>(12000);

  const method = DRYING_METHODS[dryingMethod];

  // Active compound curve peaks at month 8-9 for rhizome (e.g. Jahe/Kunyit)
  const rawBioactivePct = Math.round(
    100 - Math.pow(harvestMonth - 8.5, 2) * 4.5
  );
  const finalBioactiveScore = Math.max(
    30,
    Math.min(98, Math.round(rawBioactivePct * method.retentionFactor))
  );

  const isHarvestAgeOptimal = harvestMonth >= 8 && harvestMonth <= 9;
  const isPostHarvestOptimal = isHarvestAgeOptimal && method.isRecommended;

  // Math: Rendemen = (Bobot Kering / Bobot Basah) * 100%
  const dryWeightGram = Math.round(freshWeightGram * method.dryRatio);
  const rendemenPct = ((dryWeightGram / freshWeightGram) * 100).toFixed(1);
  const packsCount = Math.floor(dryWeightGram / 50);
  const estimatedRevenue = packsCount * pricePerPack50g;

  const morphologySign =
    harvestMonth < 7
      ? 'Daun masih hijau pekat, rimpang masih berair dan kadar zat aktif belum maksimal.'
      : harvestMonth <= 9
      ? 'Daun dan batang menguning lalu mengering alami (>60%); rimpang padat dan aroma menyengat.'
      : 'Rimpang mulai terlalu tua dan berserat keras; sebagian tunas baru mulai tumbuh menyerap cadangan pati.';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Harvest Curve & Post-Harvest Visual (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#18221B]">
                Kurva Kematangan Fisiologis &amp; Kualitas Simplisia
              </h2>
              <p className="text-xs sm:text-sm text-[#526057]">
                Tentukan umur panen rimpang serta suhu pengeringan agar kadar senyawa aktif tetap tinggi.
              </p>
            </div>
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold ${
                isPostHarvestOptimal
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border border-amber-200'
              }`}
            >
              {isPostHarvestOptimal ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>MUTU SIMPLISIA OPTIMAL</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>PERBAIKI UMUR / SUHU</span>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
            {/* Curve SVG */}
            <div className="sm:col-span-7 bg-[#FAFBF9] border border-[#E2E6DF] rounded-lg p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-[#18221B]">
                  Kadar Zat Aktif vs Umur Panen
                </span>
                <span className="font-mono font-bold text-emerald-800 tabular-nums">
                  Skor Mutu: {finalBioactiveScore}%
                </span>
              </div>

              <svg
                viewBox="0 0 280 145"
                className="w-full h-auto"
                role="img"
                aria-label="Kurva kadar senyawa aktif terhadap umur panen bulan ke-4 hingga ke-10"
              >
                {/* Optimal Zone Highlight */}
                <rect
                  x={40 + (8 - 4) * 35}
                  y="15"
                  width="35"
                  height="105"
                  fill="rgba(21, 128, 61, 0.1)"
                />
                <text
                  x={40 + 4.5 * 35}
                  y="26"
                  textAnchor="middle"
                  fontSize="8.5"
                  fill="#166534"
                  fontWeight="600"
                >
                  Zona Panen Ideal (8–9 Bln)
                </text>

                {/* Axes */}
                <line x1="35" y1="120" x2="265" y2="120" stroke="#94A3B8" strokeWidth="1" />
                <line x1="35" y1="15" x2="35" y2="120" stroke="#94A3B8" strokeWidth="1" />

                {/* Curve across months 4..10 */}
                <polyline
                  fill="none"
                  stroke="#15803D"
                  strokeWidth="2.5"
                  points={[4, 5, 6, 7, 8, 9, 10]
                    .map((m) => {
                      const pct = Math.max(
                        30,
                        Math.min(
                          98,
                          Math.round(
                            (100 - Math.pow(m - 8.5, 2) * 4.5) * method.retentionFactor
                          )
                        )
                      );
                      const x = 40 + (m - 4) * 35;
                      const y = 120 - pct * 0.95;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />

                {/* Month ticks */}
                {[4, 5, 6, 7, 8, 9, 10].map((m) => {
                  const x = 40 + (m - 4) * 35;
                  return (
                    <text key={m} x={x} y="135" textAnchor="middle" fontSize="9" fill="#4A584F">
                      B{m}
                    </text>
                  );
                })}

                {/* Active Point */}
                {(() => {
                  const x = 40 + (harvestMonth - 4) * 35;
                  const y = 120 - finalBioactiveScore * 0.95;
                  return (
                    <g>
                      <line
                        x1={x}
                        y1={y}
                        x2={x}
                        y2="120"
                        stroke="#15803D"
                        strokeDasharray="2 2"
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r="5.5"
                        fill={isPostHarvestOptimal ? '#15803D' : '#D97706'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })()}
              </svg>

              <div className="mt-2 p-2.5 rounded bg-white border border-[#E2E6DF] text-xs text-[#36443B]">
                <span className="font-semibold text-[#18221B]">Ciri Morfologi (Bulan ke-{harvestMonth}): </span>
                {morphologySign}
              </div>
            </div>

            {/* Post-Harvest Reference Photo */}
            <div className="sm:col-span-5 rounded-lg overflow-hidden border border-[#E2E6DF] bg-white flex flex-col">
              <ResilientImage
                src={ASSETS.harvestTray}
                alt="Hasil panen rimpang jahe, kunyit, dan daun obat di atas tampah bambu dengan timbangan digital"
                fallbackTitle="Pascapanen & Pengeringan Simplisia"
                className="w-full h-44 sm:h-48 object-cover"
              />
              <div className="p-3 text-xs text-[#4A584F] space-y-1">
                <div className="font-semibold text-[#18221B]">Alur Higienitas Pascapanen</div>
                <p>
                  Sortasi basah → Cuci air mengalir → Tiriskan → Perajangan tipis (3–5 mm) → Pengeringan suhu terkontrol → Kemasan kedap udara.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Zone: Controls & Rendemen Math Calculator (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[#18221B]">
                Penentuan Panen &amp; Pengeringan
              </h2>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <label htmlFor="harvest-month">Umur Panen Tanaman Rimpang</label>
                <span className="font-mono tabular-nums font-semibold">
                  Bulan ke-{harvestMonth}
                </span>
              </div>
              <input
                id="harvest-month"
                type="range"
                min={4}
                max={10}
                step={1}
                value={harvestMonth}
                onChange={(e) => setHarvestMonth(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[#4A584F]">
                Pilih Metode Pengeringan Simplisia
              </div>
              {(Object.keys(DRYING_METHODS) as DryingMethod[]).map((key) => {
                const m = DRYING_METHODS[key];
                const selected = dryingMethod === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDryingMethod(key)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors ${
                      selected
                        ? 'bg-emerald-50/70 border-emerald-700 text-[#18221B]'
                        : 'bg-[#FAFBF9] border-[#E2E6DF] text-[#36443B] hover:border-[#BFC9BA]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span>{m.label}</span>
                      <span className="font-mono tabular-nums">{m.tempLabel}</span>
                    </div>
                    <div className="text-[11px] text-[#526057] mt-1">{m.qualityText}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mathematics Rendemen & Value Calculator */}
          <div className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Calculator className="w-4 h-4 text-violet-700" aria-hidden="true" />
              <h3 className="text-base font-semibold text-[#18221B]">
                Kalkulator Rendemen &amp; Nilai Prakarya
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="fresh-weight" className="block text-[11px] font-medium text-[#4A584F] mb-1">
                  Bobot Basah Panen (gram)
                </label>
                <input
                  id="fresh-weight"
                  type="number"
                  min={200}
                  max={50000}
                  step={100}
                  value={freshWeightGram}
                  onChange={(e) => setFreshWeightGram(Math.max(100, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-sm font-mono tabular-nums rounded-md border border-[#D4DBD0] bg-[#FAFBF9]"
                />
              </div>
              <div>
                <label htmlFor="pack-price" className="block text-[11px] font-medium text-[#4A584F] mb-1">
                  Harga Kemasan 50g (Rp)
                </label>
                <input
                  id="pack-price"
                  type="number"
                  min={1000}
                  max={100000}
                  step={1000}
                  value={pricePerPack50g}
                  onChange={(e) => setPricePerPack50g(Math.max(1000, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-sm font-mono tabular-nums rounded-md border border-[#D4DBD0] bg-[#FAFBF9]"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#F7F8F5] border border-[#E2E6DF] space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#4A584F]">Bobot Kering Simplisia:</span>
                <span className="font-mono font-semibold text-[#18221B] tabular-nums">
                  {dryWeightGram.toLocaleString('id-ID')} gram
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#4A584F]">Rendemen ((Kering/Basah) × 100%):</span>
                <span className="font-mono font-semibold text-emerald-800 tabular-nums">
                  {rendemenPct}%
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E2E6DF] pt-2">
                <span className="text-[#4A584F]">Jumlah Kemasan (50 g/pack):</span>
                <span className="font-mono font-semibold text-[#18221B] tabular-nums">
                  {packsCount} kemasan
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#4A584F]">Estimasi Nilai Produk:</span>
                <span className="font-mono font-bold text-emerald-800 tabular-nums">
                  Rp {estimatedRevenue.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={!isPostHarvestOptimal}
              onClick={onMarkComplete}
              className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:bg-[#BFC9BA] disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-2"
            >
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>
                {isCompleted
                  ? 'Bagian 5 Sudah Selesai'
                  : isPostHarvestOptimal
                  ? 'Selesaikan Evaluasi Panen & Tandai Selesai'
                  : 'Pilih Umur 8–9 Bulan & Pengeringan Aman'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
