import React, { useState } from 'react';
import {
  CheckCircle2,
  Droplets,
  Bug,
  ShieldCheck,
  RotateCcw,
  Play,
  AlertTriangle,
} from 'lucide-react';

interface Module4MerawatProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
}

interface PhaseLog {
  phase: number;
  weekLabel: string;
  health: number;
  moisture: number;
  pestRisk: number;
  note: string;
}

const PHASE_EVENTS = [
  {
    phase: 1,
    weekLabel: 'Minggu 1–3 (Fase Tunas)',
    weather: 'Cerah Berawan · Kebutuhan air sedang',
    pestPressure: 15,
  },
  {
    phase: 2,
    weekLabel: 'Minggu 4–6 (Fase Vegetatif Daun)',
    weather: 'Kemarau Terik · Penguapan tinggi (butuh mulsa)',
    pestPressure: 30,
  },
  {
    phase: 3,
    weekLabel: 'Minggu 7–9 (Serangan Kutu Daun)',
    weather: 'Lembap Hangat · Hama kutu daun & gulma muncul',
    pestPressure: 55,
  },
  {
    phase: 4,
    weekLabel: 'Minggu 10–12 (Pembesaran Rimpang/Organ)',
    weather: 'Hujan Ringan · Butuh nutrisi organik & sanitasi gulma',
    pestPressure: 25,
  },
];

export const Module4Merawat: React.FC<Module4MerawatProps> = ({
  isCompleted,
  onMarkComplete,
}) => {
  // Interactive care controls
  const [waterMl, setWaterMl] = useState<number>(300);
  const [liquidFertilizerMl, setLiquidFertilizerMl] = useState<number>(10);
  const [useMulch, setUseMulch] = useState<boolean>(true);
  const [sprayBotanicalPesticide, setSprayBotanicalPesticide] = useState<boolean>(false);
  const [weedControl, setWeedControl] = useState<boolean>(false);

  const [currentPhaseIndex, setCurrentPhaseIndex] = useState<number>(0);
  const [logs, setLogs] = useState<PhaseLog[]>([
    {
      phase: 0,
      weekLabel: 'Awal Tanam (Minggu 0)',
      health: 85,
      moisture: 62,
      pestRisk: 10,
      note: 'Bibit sehat baru ditanam pada media gembur.',
    },
  ]);

  const lastLog = logs[logs.length - 1];
  const isFinishedAllPhases = currentPhaseIndex >= PHASE_EVENTS.length;
  const activeEvent = !isFinishedAllPhases
    ? PHASE_EVENTS[currentPhaseIndex]
    : PHASE_EVENTS[PHASE_EVENTS.length - 1];

  // Live preview of environmental impact
  const previewMoisture = Math.min(
    95,
    Math.max(
      15,
      Math.round(
        (waterMl / 600) * 75 +
          (useMulch ? 16 : -10) +
          (currentPhaseIndex === 1 ? -10 : currentPhaseIndex === 3 ? 12 : 0)
      )
    )
  );

  const runNextPhase = () => {
    if (isFinishedAllPhases) return;
    const ev = PHASE_EVENTS[currentPhaseIndex];

    // Calculate moisture for this phase
    const moisture = previewMoisture;
    const isMoistureGood = moisture >= 50 && moisture <= 75;

    // Calculate pest risk
    let pestRisk = ev.pestPressure;
    if (sprayBotanicalPesticide) pestRisk = Math.max(5, pestRisk - 35);
    if (weedControl) pestRisk = Math.max(5, pestRisk - 15);

    // Calculate fertilizer bonus/penalty
    const isFertGood = liquidFertilizerMl >= 8 && liquidFertilizerMl <= 15;

    let healthDelta = 0;
    const notes: string[] = [];

    if (isMoistureGood) {
      healthDelta += 6;
      notes.push('Kelembapan tanah ideal');
    } else if (moisture < 50) {
      healthDelta -= 12;
      notes.push('Tanaman kekurangan air / penguapan tinggi');
    } else {
      healthDelta -= 10;
      notes.push('Media terlalu basah berisiko busuk akar');
    }

    if (isFertGood) {
      healthDelta += 5;
      notes.push('nutrisi organik tercukupi');
    } else if (liquidFertilizerMl < 8) {
      healthDelta -= 6;
      notes.push('kekurangan unsur hara');
    } else {
      healthDelta -= 8;
      notes.push('dosis pupuk berlebih (daun terbakar)');
    }

    if (pestRisk > 30) {
      healthDelta -= 14;
      notes.push('hama kutu daun menyerang');
    } else {
      healthDelta += 4;
      notes.push('hama & gulma terkendali');
    }

    const nextHealth = Math.min(100, Math.max(20, lastLog.health + healthDelta));

    const nextLogs = [
      ...logs,
      {
        phase: ev.phase,
        weekLabel: ev.weekLabel,
        health: nextHealth,
        moisture,
        pestRisk,
        note: notes.join(', ') + '.',
      },
    ];
    setLogs(nextLogs);
    const nextIdx = currentPhaseIndex + 1;
    setCurrentPhaseIndex(nextIdx);

    if (nextIdx === PHASE_EVENTS.length && nextHealth >= 80) {
      onMarkComplete();
    }
  };

  const resetSimulation = () => {
    setCurrentPhaseIndex(0);
    setLogs([
      {
        phase: 0,
        weekLabel: 'Awal Tanam (Minggu 0)',
        health: 85,
        moisture: 62,
        pestRisk: 10,
        note: 'Bibit sehat baru ditanam pada media gembur.',
      },
    ]);
  };

  const passedChallenge = isFinishedAllPhases && lastLog.health >= 80;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Live Growth & Telemetry Stage (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#18221B]">
                Simulator Pemeliharaan 12 Minggu &amp; Sensor Mikro-Kebun
              </h2>
              <p className="text-xs sm:text-sm text-[#526057]">
                Pertahankan kesehatan tanaman minimal 80% hingga Minggu ke-12 menggunakan perawatan ramah lingkungan.
              </p>
            </div>
            <button
              type="button"
              onClick={resetSimulation}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#36443B] bg-[#F2F5F0] hover:bg-[#E4EAE0] rounded-lg transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ulangi Simulasi</span>
            </button>
          </div>

          {/* Current Weather / Phase Banner */}
          <div className="p-3.5 rounded-lg bg-[#FAFBF9] border border-[#E2E6DF] flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs sm:text-sm">
              <span className="font-semibold text-[#18221B]">
                {isFinishedAllPhases ? 'Siklus 12 Minggu Selesai' : activeEvent.weekLabel}:{' '}
              </span>
              <span className="text-[#4A584F]">
                {isFinishedAllPhases
                  ? passedChallenge
                    ? 'Tanaman tumbuh optimal siap panen!'
                    : 'Kesehatan akhir < 80%. Ulangi simulasi dengan dosis lebih presisi.'
                  : activeEvent.weather}
              </span>
            </div>
            <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
              Fase {Math.min(4, currentPhaseIndex)}/4
            </span>
          </div>

          {/* Plant Health SVG Chart & Visual Plant Stage */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
            {/* Plant Stage SVG */}
            <div className="sm:col-span-5 bg-[#FAFBF9] border border-[#E2E6DF] rounded-lg p-4 flex flex-col items-center justify-between">
              <svg
                viewBox="0 0 200 190"
                className="w-full max-w-[190px] h-auto"
                role="img"
                aria-label="Visualisasi pertumbuhan tanaman obat"
              >
                {/* Ground */}
                <rect x="0" y="150" width="200" height="40" rx="4" fill="#6B4F35" />
                {/* Straw Mulch */}
                {useMulch && (
                  <g stroke="#EAB308" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="20" y1="150" x2="180" y2="150" />
                    <line x1="30" y1="146" x2="85" y2="148" />
                    <line x1="110" y1="147" x2="170" y2="145" />
                  </g>
                )}

                {/* Plant height scales with phase */}
                {(() => {
                  const growth = 0.45 + currentPhaseIndex * 0.14;
                  const stemTop = 150 - 95 * growth;
                  const leafColor =
                    lastLog.health >= 80
                      ? '#15803D'
                      : lastLog.health >= 60
                      ? '#65A30D'
                      : '#CA8A04';
                  return (
                    <g>
                      <line
                        x1="100"
                        y1="150"
                        x2="100"
                        y2={stemTop}
                        stroke={leafColor}
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <path
                        d={`M 100 ${stemTop + 35} C 75 ${stemTop + 20} 55 ${stemTop + 30} 48 ${stemTop + 42} C 68 ${stemTop + 46} 85 ${stemTop + 42} 100 ${stemTop + 35} Z`}
                        fill={leafColor}
                      />
                      <path
                        d={`M 100 ${stemTop + 25} C 125 ${stemTop + 10} 145 ${stemTop + 20} 152 ${stemTop + 32} C 132 ${stemTop + 36} 115 ${stemTop + 32} 100 ${stemTop + 25} Z`}
                        fill={leafColor}
                      />
                      {currentPhaseIndex >= 2 && (
                        <>
                          <path
                            d={`M 100 ${stemTop + 10} C 78 ${stemTop - 8} 60 ${stemTop + 4} 55 ${stemTop + 16} C 72 ${stemTop + 18} 88 ${stemTop + 16} 100 ${stemTop + 10} Z`}
                            fill={leafColor}
                          />
                          <path
                            d={`M 100 ${stemTop} C 122 ${stemTop - 16} 140 ${stemTop - 4} 145 ${stemTop + 8} C 128 ${stemTop + 12} 112 ${stemTop + 10} 100 ${stemTop} Z`}
                            fill={leafColor}
                          />
                        </>
                      )}
                      {/* Pest dots if high risk */}
                      {lastLog.pestRisk > 30 && (
                        <g fill="#DC2626">
                          <circle cx="72" cy={stemTop + 36} r="2.5" />
                          <circle cx="132" cy={stemTop + 26} r="2.5" />
                          <circle cx="80" cy={stemTop + 12} r="2.5" />
                        </g>
                      )}
                    </g>
                  );
                })()}
              </svg>
              <div className="text-xs text-center text-[#4A584F] mt-2">
                Status Kesehatan:{' '}
                <strong
                  className={
                    lastLog.health >= 80
                      ? 'text-emerald-800'
                      : lastLog.health >= 60
                      ? 'text-amber-700'
                      : 'text-red-700'
                  }
                >
                  {lastLog.health >= 80
                    ? 'OPTIMAL'
                    : lastLog.health >= 60
                    ? 'PERLU PERHATIAN'
                    : 'KRITIS'}
                </strong>
              </div>
            </div>

            {/* Growth & Moisture Coordinate Chart */}
            <div className="sm:col-span-7 bg-[#FAFBF9] border border-[#E2E6DF] rounded-lg p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-[#18221B]">
                  Grafik Kesehatan &amp; Kelembapan (%)
                </span>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="text-emerald-800 font-medium">● Kesehatan</span>
                  <span className="text-sky-700 font-medium">● Kelembapan</span>
                </div>
              </div>

              <svg
                viewBox="0 0 280 140"
                className="w-full h-auto"
                role="img"
                aria-label="Grafik perkembangan kesehatan dan kelembapan tanaman per fase"
              >
                {/* Grid lines */}
                {[20, 50, 80, 100].map((val) => {
                  const y = 120 - val;
                  return (
                    <g key={val}>
                      <line
                        x1="32"
                        y1={y}
                        x2="265"
                        y2={y}
                        stroke={val === 80 ? '#15803D' : '#E2E6DF'}
                        strokeDasharray={val === 80 ? '3 3' : undefined}
                        strokeWidth="1"
                      />
                      <text x="26" y={y + 3} textAnchor="end" fontSize="9" fill="#64748B">
                        {val}%
                      </text>
                    </g>
                  );
                })}

                {/* Health polyline */}
                {logs.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#15803D"
                    strokeWidth="2.5"
                    points={logs
                      .map((l, idx) => `${40 + idx * 54},${120 - l.health}`)
                      .join(' ')}
                  />
                )}
                {/* Moisture polyline */}
                {logs.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                    points={logs
                      .map((l, idx) => `${40 + idx * 54},${120 - l.moisture}`)
                      .join(' ')}
                  />
                )}

                {logs.map((l, idx) => {
                  const x = 40 + idx * 54;
                  return (
                    <g key={l.phase}>
                      <circle cx={x} cy={120 - l.health} r="4" fill="#15803D" />
                      <circle cx={x} cy={120 - l.moisture} r="3.5" fill="#0284C7" />
                      <text x={x} y="135" textAnchor="middle" fontSize="9" fill="#4A584F">
                        F{l.phase}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="mt-2 p-2.5 rounded bg-white border border-[#E2E6DF] text-xs text-[#36443B]">
                <span className="font-semibold text-[#18221B]">Catatan Fase Terakhir: </span>
                {lastLog.note}
              </div>
            </div>
          </div>

          {/* Real-time Telemetry Summary Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-[#F7F8F5] border border-[#E2E6DF]">
              <div className="text-[11px] text-[#526057]">Kesehatan Daun</div>
              <div className="font-mono text-lg font-bold text-[#18221B] tabular-nums">
                {lastLog.health}%
              </div>
            </div>
            <div className="p-3 rounded-lg bg-[#F7F8F5] border border-[#E2E6DF]">
              <div className="text-[11px] text-[#526057]">Prediksi Kelembapan</div>
              <div className="font-mono text-lg font-bold text-sky-800 tabular-nums">
                {previewMoisture}%
              </div>
            </div>
            <div className="p-3 rounded-lg bg-[#F7F8F5] border border-[#E2E6DF]">
              <div className="text-[11px] text-[#526057]">Risiko Hama</div>
              <div className="font-mono text-lg font-bold text-amber-800 tabular-nums">
                {lastLog.pestRisk}%
              </div>
            </div>
          </div>
        </div>

        {/* Right Zone: Control & IPM Deck (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <Droplets className="w-4 h-4" aria-hidden="true" />
              <span>Panel Tindakan Perawatan</span>
            </div>
            <h2 className="text-lg font-semibold text-[#18221B]">
              Atur Dosis Air, Pupuk &amp; Pengendalian Hama
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <label htmlFor="water-slider">Volume Penyiraman Harian</label>
                <span className="font-mono tabular-nums">{waterMl} mL/hari</span>
              </div>
              <input
                id="water-slider"
                type="range"
                min={100}
                max={600}
                step={50}
                value={waterMl}
                onChange={(e) => setWaterMl(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-[11px] text-[#526057] mt-0.5">
                Target kelembapan tanah ideal: 50%–75%.
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <label htmlFor="fert-slider">Pupuk Organik Cair (per Liter air)</label>
                <span className="font-mono tabular-nums">{liquidFertilizerMl} mL/L</span>
              </div>
              <input
                id="fert-slider"
                type="range"
                min={0}
                max={25}
                step={1}
                value={liquidFertilizerMl}
                onChange={(e) => setLiquidFertilizerMl(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-[11px] text-[#526057] mt-0.5">
                Rekomendasi pengenceran aman: 8–15 mL/L.
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <label className="flex items-start gap-3 p-3 rounded-lg bg-[#FAFBF9] border border-[#E2E6DF] cursor-pointer">
                <input
                  type="checkbox"
                  checked={useMulch}
                  onChange={(e) => setUseMulch(e.target.checked)}
                  className="w-4 h-4 accent-emerald-700 mt-0.5"
                />
                <div className="text-xs">
                  <div className="font-semibold text-[#18221B]">
                    Pasang Mulsa Jerami (Rekayasa Suhu)
                  </div>
                  <div className="text-[#526057]">
                    Menahan penguapan air saat cuaca kemarau dan menekan gulma.
                  </div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 rounded-lg bg-[#FAFBF9] border border-[#E2E6DF] cursor-pointer">
                <input
                  type="checkbox"
                  checked={sprayBotanicalPesticide}
                  onChange={(e) => setSprayBotanicalPesticide(e.target.checked)}
                  className="w-4 h-4 accent-emerald-700 mt-0.5"
                />
                <div className="text-xs">
                  <div className="font-semibold text-[#18221B] flex items-center gap-1.5">
                    <Bug className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                    <span>Semprot Pestisida Nabati (Ekstrak Bawang Putih/Nimba)</span>
                  </div>
                  <div className="text-[#526057]">
                    Mengusir kutu daun tanpa meninggalkan residu kimia berbahaya pada obat.
                  </div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 rounded-lg bg-[#FAFBF9] border border-[#E2E6DF] cursor-pointer">
                <input
                  type="checkbox"
                  checked={weedControl}
                  onChange={(e) => setWeedControl(e.target.checked)}
                  className="w-4 h-4 accent-emerald-700 mt-0.5"
                />
                <div className="text-xs">
                  <div className="font-semibold text-[#18221B] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Penyiangan Gulma Mekanis</span>
                  </div>
                  <div className="text-[#526057]">
                    Mencegah perebutan hara dan memutus tempat berlindung hama.
                  </div>
                </div>
              </label>
            </div>
          </div>

          <button
            type="button"
            disabled={isFinishedAllPhases}
            onClick={runNextPhase}
            className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:bg-[#BFC9BA] disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4" aria-hidden="true" />
            <span>
              {isFinishedAllPhases
                ? 'Simulasi 4 Fase Selesai'
                : `Jalankan Fase ${currentPhaseIndex + 1}: ${activeEvent.weekLabel}`}
            </span>
          </button>

          {isFinishedAllPhases && !passedChallenge && (
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-2 text-xs text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Kesehatan akhir {lastLog.health}% (di bawah 80%). Tekan Ulangi Simulasi lalu jaga kelembapan 50–75% serta kendalikan hama di Fase 3.
              </span>
            </div>
          )}

          {(passedChallenge || isCompleted) && (
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-xs sm:text-sm text-emerald-900 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>Bagian 4 selesai! Tanaman terawat sehat hingga siap panen.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
