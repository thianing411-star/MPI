import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Cpu,
  FlaskConical,
  RotateCcw,
  Ruler,
  Wrench,
} from 'lucide-react';
import { ASSETS, PROBLEM_MODULES } from '../data/budidayaData';
import { ModuleId } from '../types/mpi';
import { ResilientImage } from './ResilientImage';

interface BerandaProps {
  completedIds: ModuleId[];
  onSelectModule: (id: ModuleId) => void;
  onResetProgress: () => void;
}

export const Beranda: React.FC<BerandaProps> = ({
  completedIds,
  onSelectModule,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const completedCount = completedIds.length;
  const progressPct = Math.round((completedCount / PROBLEM_MODULES.length) * 100);
  const nextIncompleteModule =
    PROBLEM_MODULES.find((m) => !completedIds.includes(m.id)) || PROBLEM_MODULES[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#18221B]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#F7F8F5]/95 backdrop-blur-sm border-b border-[#E2E6DF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-[#18221B] whitespace-nowrap shrink-0"
          >
            Budidaya Tanaman Obat
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Navigasi Beranda"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4A584F]"
          >
            <a
              href="#top"
              className="hover:text-[#18221B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Beranda
            </a>
            <a
              href="#daftar-masalah"
              className="hover:text-[#18221B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Daftar Masalah
            </a>
            <a
              href="#kerangka-stem"
              className="hover:text-[#18221B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Pendekatan STEM
            </a>
            <a
              href="#progres-belajar"
              className="hover:text-[#18221B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Progres Belajar
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onSelectModule(nextIncompleteModule.id)}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-700"
            >
              {completedCount === 0
                ? 'Mulai Belajar'
                : completedCount === 5
                ? 'Ulas Materi'
                : `Lanjut Bagian ${nextIncompleteModule.id}`}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
        {/* Hero Split Section */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-[#E2E6DF] rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#526057]">
                  <span>Prakarya SMP Kelas VIII</span>
                  <span aria-hidden="true">·</span>
                  <span>Media Pembelajaran Interaktif STEM</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{completedCount}/5 Bagian Selesai</span>
                </div>

                <h1
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18221B] leading-[1.15]"
                  style={{ textWrap: 'balance' }}
                >
                  Budidaya Tanaman Obat Melalui Pemecahan Masalah STEM
                </h1>

                <p className="text-sm sm:text-base text-[#36443B] leading-relaxed max-w-xl">
                  Pecahkan lima masalah nyata di kebun sekolah—mulai dari mengenali senyawa aktif tanaman obat, meracik media tanam, merancang bedengan, merawat pertumbuhan, hingga memanen simplisia berkualitas.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectModule(nextIncompleteModule.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>
                    {completedCount === 0
                      ? 'Mulai Bagian 1'
                      : completedCount === 5
                      ? 'Buka Bagian 1'
                      : `Lanjutkan ke Bagian ${nextIncompleteModule.id}`}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="#daftar-masalah"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#18221B] bg-[#F7F8F5] border border-[#DCE2D8] rounded-lg hover:bg-[#EDF1EB] transition-colors whitespace-nowrap shrink-0"
                >
                  Lihat 5 Masalah
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#E2E6DF] bg-white min-h-[260px]">
              <ResilientImage
                src={ASSETS.heroTaman}
                alt="Siswa SMP merawat kebun Tanaman Obat Keluarga (TOGA) di rumah kaca sekolah"
                fallbackTitle="Kebun Tanaman Obat Keluarga Sekolah"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>

          {/* 4-Column STEM Strip below hero split */}
          <div
            id="kerangka-stem"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <div className="bg-white border border-[#E2E6DF] rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                <FlaskConical className="w-4 h-4" aria-hidden="true" />
                <span>Science (Sains)</span>
              </div>
              <p className="text-xs text-[#4A584F] leading-relaxed">
                Morfologi tanaman obat, senyawa bioaktif, pH &amp; porositas tanah, serta fisiologi panen.
              </p>
            </div>
            <div className="bg-white border border-[#E2E6DF] rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-sky-800">
                <Cpu className="w-4 h-4" aria-hidden="true" />
                <span>Technology (Teknologi)</span>
              </div>
              <p className="text-xs text-[#4A584F] leading-relaxed">
                Simulasi sensor kelembapan, pirolisis sekam bakar, pestisida nabati, dan pengeringan terkontrol.
              </p>
            </div>
            <div className="bg-white border border-[#E2E6DF] rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-800">
                <Wrench className="w-4 h-4" aria-hidden="true" />
                <span>Engineering (Rekayasa)</span>
              </div>
              <p className="text-xs text-[#4A584F] leading-relaxed">
                Lapisan drainase polybag, tata letak bedengan, pemasangan mulsa, dan alur higienitas pascapanen.
              </p>
            </div>
            <div className="bg-white border border-[#E2E6DF] rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-violet-800">
                <Ruler className="w-4 h-4" aria-hidden="true" />
                <span>Mathematics (Matematika)</span>
              </div>
              <p className="text-xs text-[#4A584F] leading-relaxed">
                Rasio campuran media, volume silinder polybag, populasi per m², dan persentase rendemen.
              </p>
            </div>
          </div>
        </section>

        {/* Problem List Section (1-5) */}
        <section id="daftar-masalah" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E2E6DF] pb-4">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight text-[#18221B]">
                Daftar Masalah Pembelajaran
              </h2>
              <p className="text-sm text-[#526057]">
                Pilih salah satu bagian di bawah ini untuk memulai simulasi STEM. Bagian yang telah selesai otomatis diberi tanda centang.
              </p>
            </div>
            <div className="text-xs font-mono font-semibold text-emerald-800 tabular-nums">
              {completedCount} / 5 Bagian Selesai
            </div>
          </div>

          <div className="space-y-3">
            {PROBLEM_MODULES.map((mod) => {
              const isDone = completedIds.includes(mod.id);
              return (
                <article
                  key={mod.id}
                  className={`bg-white border rounded-xl p-5 sm:p-6 transition-colors ${
                    isDone
                      ? 'border-emerald-300 bg-emerald-50/20'
                      : 'border-[#E2E6DF] hover:border-[#BFC9BA]'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#526057]">
                        <span>{mod.stemFocus}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{mod.estimatedMinutes} menit</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            isDone ? 'text-emerald-800' : 'text-[#526057]'
                          }`}
                        >
                          {isDone ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                              <span>Selesai</span>
                            </>
                          ) : (
                            <>
                              <Circle className="w-3.5 h-3.5 text-[#8E9B92]" aria-hidden="true" />
                              <span>Belum Selesai</span>
                            </>
                          )}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-[#18221B] flex items-center gap-2.5">
                        {isDone && (
                          <span
                            aria-label="Bagian selesai"
                            className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-700 text-white shrink-0"
                          >
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          </span>
                        )}
                        <span>{mod.title}</span>
                      </h3>

                      <p className="text-sm text-[#36443B] leading-relaxed">
                        {mod.problemQuestion}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectModule(mod.id)}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          isDone
                            ? 'bg-white text-emerald-800 border border-emerald-300 hover:bg-emerald-50'
                            : 'bg-[#18221B] text-white hover:bg-[#2A382F]'
                        }`}
                      >
                        <span>{isDone ? 'Buka Kembali' : 'Pelajari Bagian'}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Progress Summary & Reset Section */}
        <section
          id="progres-belajar"
          className="bg-white border border-[#E2E6DF] rounded-xl p-6 sm:p-7 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#18221B]">
                Progres Penyelesaian Modul
              </h2>
              <p className="text-xs sm:text-sm text-[#526057]">
                {completedCount === 5
                  ? 'Selamat! Seluruh 5 tahapan masalah budidaya tanaman obat telah selesai dipelajari.'
                  : 'Selesaikan simulasi dan tantangan di setiap bagian untuk mendapatkan tanda centang lengkap.'}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-lg font-bold text-emerald-800 tabular-nums">
                {progressPct}% ({completedCount}/5)
              </span>
              {completedCount > 0 && !confirmReset && (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#4A584F] bg-[#F7F8F5] border border-[#DCE2D8] rounded-lg hover:text-[#18221B] transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Progres</span>
                </button>
              )}
              {confirmReset && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                    className="px-3 py-1.5 text-xs font-semibold text-white bg-red-700 rounded-lg hover:bg-red-800 whitespace-nowrap"
                  >
                    Ya, Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 text-xs font-medium text-[#36443B] bg-[#F2F5F0] rounded-lg hover:bg-[#E2E6DF] whitespace-nowrap"
                  >
                    Batal
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="h-2.5 w-full rounded-full bg-[#E8ECE6] overflow-hidden">
            <div
              className="h-full bg-emerald-700 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
            {PROBLEM_MODULES.map((mod) => {
              const done = completedIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onSelectModule(mod.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium text-left transition-colors ${
                    done
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-[#FAFBF9] border-[#E2E6DF] text-[#526057] hover:border-[#BFC9BA]'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                  ) : (
                    <Circle className="w-4 h-4 text-[#9AA69E] shrink-0" aria-hidden="true" />
                  )}
                  <span className="truncate">{mod.title}</span>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E2E6DF] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#526057]">
          <span>Media Pembelajaran Interaktif (MPI) STEM · Prakarya SMP Kelas VIII</span>
          <span>Topik: Budidaya Tanaman Obat Keluarga (TOGA)</span>
        </div>
      </footer>
    </div>
  );
};
