import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  Compass,
  Cpu,
  FileDown,
  FlaskConical,
  Gamepad2,
  Play,
  RotateCcw,
  Ruler,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { MPI_CONFIG } from '../config/mpiConfig';
import { ASSETS, PROBLEM_MODULES } from '../data/budidayaData';
import { InquiryState, ModuleId } from '../types/mpi';
import { MascotGuide } from './MascotGuide';
import { ResilientImage } from './ResilientImage';

interface BerandaProps {
  completedIds: ModuleId[];
  inquiryState: InquiryState;
  adventure3dCompleted: boolean;
  onSelectModule: (id: ModuleId) => void;
  onOpenInquiry: () => void;
  onOpenAdventure3D: () => void;
  onResetProgress: () => void;
}

const GAME_3D_POSTS = [
  { pos: 'Pos 1', title: 'Kebun Tanaman Obat', desc: 'Eksplorasi 5 jenis tanaman TOGA' },
  { pos: 'Pos 2', title: 'Rumah Kaca & Gudang', desc: 'Racik komposisi media tanam' },
  { pos: 'Pos 3', title: 'Lahan Bedengan', desc: 'Simulasi urutan menanam tepat' },
  { pos: 'Pos 4', title: 'Zona Perawatan', desc: 'Siram, siangi gulma & pupuk' },
  { pos: 'Pos 5', title: 'Area Panen & Lumbung', desc: 'Panen rimpang & pascapanen' },
  { pos: 'Pos 6', title: 'Gerbang Penjaga Alam', desc: 'Kuis evaluasi 10 soal & lencana' },
];

const MODULE_THUMBNAILS: Record<ModuleId, { src: string; alt: string }> = {
  1: {
    src: ASSETS.herbJaheKunyit,
    alt: 'Rimpang jahe dan kunyit segar sebagai tanaman obat keluarga',
  },
  2: {
    src: ASSETS.soilLayers,
    alt: 'Lapisan tanah subur, kompos, dan sekam bakar untuk media tanam',
  },
  3: {
    src: ASSETS.herbLidahBuaya,
    alt: 'Bibit lidah buaya siap tanam dalam wadah budidaya',
  },
  4: {
    src: ASSETS.heroTaman,
    alt: 'Perawatan tanaman obat keluarga di kebun sekolah',
  },
  5: {
    src: ASSETS.harvestTray,
    alt: 'Hasil panen dan pengeringan simplisia tanaman obat',
  },
};

export const Beranda: React.FC<BerandaProps> = ({
  completedIds,
  inquiryState,
  adventure3dCompleted,
  onSelectModule,
  onOpenInquiry,
  onOpenAdventure3D,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const completedCount = completedIds.length;
  const progressPct = Math.round((completedCount / PROBLEM_MODULES.length) * 100);
  const inquiryPct = Math.round((inquiryState.completedSteps.length / 8) * 100);
  const nextIncompleteModule =
    PROBLEM_MODULES.find((m) => !completedIds.includes(m.id)) || PROBLEM_MODULES[0];
  const hasAnyProgress =
    completedCount > 0 || adventure3dCompleted || inquiryState.completedSteps.length > 0;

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
              href="#game-petualangan-3d"
              className="hover:text-[#0F4C5C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Game 3D
            </a>
            <a
              href="#daftar-masalah"
              className="hover:text-[#18221B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Daftar Masalah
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

      <main
        id="top"
        className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12"
      >
        {/* Hero Split Section */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-[#E2E6DF] rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#526057]">
                  <span>{MPI_CONFIG.schoolName}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {MPI_CONFIG.subject} {MPI_CONFIG.gradePhase}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{MPI_CONFIG.durationLabel}</span>
                </div>

                <h1
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18221B] leading-[1.15]"
                  style={{ textWrap: 'balance' }}
                >
                  {MPI_CONFIG.topicTitle} Berbasis STEM, Lab Maya &amp; Game 3D
                </h1>

                <p className="text-sm sm:text-base text-[#36443B] leading-relaxed max-w-xl">
                  Jelajahi taman herbal 3D Golden Botanical Sanctuary, selesaikan 5 masalah nyata budidaya tanaman obat bersama {MPI_CONFIG.mascotName}, dan unduh LKPD PDF.
                </p>

                {/* Visualisasi Progress Bar 0% - 100% di area utama Beranda */}
                <div className="pt-2 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#18221B]">
                      Capaian Target Belajar (5 Modul)
                    </span>
                    <span className="font-mono font-bold text-emerald-800 tabular-nums">
                      {progressPct}% ({completedCount}/5 Modul)
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Persentase modul selesai"
                    aria-valuenow={progressPct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="relative h-3 w-full rounded-full bg-[#E8ECE6] overflow-hidden"
                  >
                    <div
                      className="h-full bg-emerald-700 rounded-full transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                    <div className="absolute inset-0 grid grid-cols-5 pointer-events-none">
                      {[1, 2, 3, 4, 5].map((step) => (
                        <div
                          key={step}
                          className={step < 5 ? 'border-r border-white/60' : ''}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between text-[11px] font-mono text-[#526057] tabular-nums">
                    <span>0% Mulai</span>
                    <span>Target 100%</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenAdventure3D}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FFFBEB] bg-[#0F4C5C] rounded-lg hover:bg-[#0B3A46] transition-colors whitespace-nowrap shrink-0 shadow-sm"
                >
                  <Gamepad2 className="w-4 h-4 text-amber-300" aria-hidden="true" />
                  <span>Mainkan Game 3D</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {inquiryState.completedSteps.length === 0
                      ? 'Misi Inkuiri & Lab Maya'
                      : `Lanjut Misi ${inquiryState.currentStep} (${inquiryPct}%)`}
                  </span>
                </button>
                <a
                  href="#daftar-masalah"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#18221B] bg-[#F7F8F5] border border-[#DCE2D8] rounded-lg hover:bg-[#EDF1EB] transition-colors whitespace-nowrap shrink-0"
                >
                  5 Masalah Prakarya
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#E2E6DF] bg-white min-h-[280px] shadow-sm">
              <ResilientImage
                src={ASSETS.heroTaman}
                alt="Siswa SMP merawat kebun Tanaman Obat Keluarga (TOGA) di rumah kaca sekolah"
                fallbackTitle="Kebun Tanaman Obat Keluarga Sekolah"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102016]/90 via-[#102016]/55 to-transparent p-5 sm:p-6 text-white">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-emerald-200">
                  <span>3 Mode Belajar Terpadu</span>
                  <span aria-hidden="true">·</span>
                  <span>Game 3D</span>
                  <span aria-hidden="true">·</span>
                  <span>Lab Maya</span>
                  <span aria-hidden="true">·</span>
                  <span>5 Modul Masalah</span>
                </div>
                <p className="mt-1 text-sm sm:text-base font-semibold text-white">
                  Pelajari tanaman obat dari kebun nyata hingga simulasi laboratorium interaktif
                </p>
              </div>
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
                Simulasi 3D WebGL, sensor kelembapan, pirolisis sekam bakar, dan pengeringan terkontrol.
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

        {/* Featured 3D Adventure Game Section: Golden Botanical Sanctuary */}
        <section
          id="game-petualangan-3d"
          className="relative overflow-hidden rounded-2xl border border-amber-500/40 bg-gradient-to-br from-[#0F4C5C] via-[#134E4A] to-[#0B3540] text-[#FFFBEB] p-6 sm:p-8 shadow-lg"
        >
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-200/90">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Golden Botanical Sanctuary 3D</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>6 Pos Eksplorasi WebGL</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold">
                    {adventure3dCompleted ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                        <span className="text-emerald-200">Selesai Dimainkan</span>
                      </>
                    ) : (
                      <>
                        <Circle className="w-3.5 h-3.5 text-amber-200/70" aria-hidden="true" />
                        <span>Siap Dijelajahi</span>
                      </>
                    )}
                  </span>
                </div>

                <h2
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FFFBEB]"
                  style={{ textWrap: 'balance' }}
                >
                  Game Petualangan Budidaya Tanaman Obat 3D
                </h2>

                <p className="text-sm sm:text-base text-amber-50/90 leading-relaxed">
                  Putar dan jelajahi pulau kebun herbal 3D secara langsung! Kumpulkan Daun Emas di setiap pos mulai dari mengenal tanaman, meracik media tanam, menanam, merawat, memanen, hingga meraih Lencana Penjaga Alam.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onOpenAdventure3D}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-[#0F4C5C] bg-amber-400 hover:bg-amber-300 transition-colors shadow-md whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>
                    {adventure3dCompleted ? 'Mainkan Lagi Game 3D' : 'Mulai Petualangan 3D'}
                  </span>
                </button>
              </div>
            </div>

            {/* 6 Pos Petualangan Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
              {GAME_3D_POSTS.map((item) => (
                <button
                  key={item.pos}
                  type="button"
                  onClick={onOpenAdventure3D}
                  className="group text-left rounded-xl border border-amber-300/25 bg-white/10 hover:bg-white/15 backdrop-blur-xs p-3.5 transition-colors flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-amber-300">
                      <span>{item.pos}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate text-amber-100/80 font-sans font-normal">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#FFFBEB] truncate">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-amber-300 shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-amber-100/80 border-t border-amber-300/20">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                <span>
                  Dilengkapi Mode Guru, audio interaktif, dan Kuis Evaluasi 10 soal di Pos 6.
                </span>
              </div>
              <span className="font-mono text-[11px] text-amber-200">
                Terintegrasi Penuh · Kembali ke Beranda Kapan Saja
              </span>
            </div>
          </div>
        </section>

        {/* Inquiry Adventure & Lab Maya Hub */}
        <section className="bg-white border border-[#E2E6DF] rounded-2xl p-5 sm:p-7 space-y-5 shadow-sm">
          <MascotGuide
            subtitle={`Tema: ${MPI_CONFIG.storyTheme} · ${MPI_CONFIG.schoolName}`}
            message="Selamat datang di misi Penjelajahan Penjaga Alam! Selesaikan Misi 0 sampai Misi 8 (Identitas, Masalah, Konsep, Lab Maya Prakarya, Grafik Olah Data, Solusi, Refleksi, Evaluasi) lalu unduh seluruh jawabanmu menjadi LKPD PDF."
          />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#526057]">
                <span>Pembelajaran Inkuiri Bertahap (Misi 0–8)</span>
                <span aria-hidden="true">·</span>
                <span>Lab Maya &amp; Grafik Canvas</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-semibold text-emerald-800 tabular-nums">
                  {inquiryState.completedSteps.length}/8 Misi Selesai ({inquiryPct}%)
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#18221B]">
                LKPD Digital Inkuiri Bertahap &amp; Ekspor PDF
              </h2>
              <p className="text-sm text-[#4A584F]">
                {inquiryState.studentName
                  ? `Peserta aktif: ${inquiryState.studentName} (${inquiryState.studentClass}) · ${inquiryState.points} Poin · ${inquiryState.m3Trials.length} data percobaan Lab Maya.`
                  : 'Isi identitas siswa pada Misi 0, lakukan minimal 3 percobaan di Lab Maya, dan unduh laporan PDF di Misi 8.'}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenInquiry}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#18221B] hover:bg-[#2A382F] transition-colors whitespace-nowrap shrink-0"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              <span>
                {inquiryState.completedSteps.length === 0
                  ? 'Buka Misi Inkuiri 0–8'
                  : 'Lanjutkan Misi & Unduh PDF'}
              </span>
            </button>
          </div>
        </section>

        {/* Problem List Section (1-5) */}
        <section id="daftar-masalah" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E2E6DF] pb-4">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight text-[#18221B]">
                Daftar Masalah Pembelajaran (5 Modul Prakarya)
              </h2>
              <p className="text-sm text-[#526057]">
                Pilih salah satu bagian di bawah ini untuk memulai simulasi STEM. Bagian yang telah selesai otomatis diberi tanda centang.
              </p>
            </div>
            <div className="text-xs font-mono font-semibold text-emerald-800 tabular-nums">
              {completedCount} / 5 Bagian Selesai
            </div>
          </div>

          <div className="space-y-3.5">
            {PROBLEM_MODULES.map((mod) => {
              const isDone = completedIds.includes(mod.id);
              const thumb = MODULE_THUMBNAILS[mod.id];
              return (
                <article
                  key={mod.id}
                  className={`bg-white border rounded-2xl p-4 sm:p-5 transition-colors ${
                    isDone
                      ? 'border-emerald-300 bg-emerald-50/20'
                      : 'border-[#E2E6DF] hover:border-[#BFC9BA]'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 max-w-3xl">
                      <div className="hidden sm:block w-24 h-24 rounded-xl overflow-hidden border border-[#E2E6DF] shrink-0 bg-[#F2F5F0]">
                        <ResilientImage
                          src={thumb.src}
                          alt={thumb.alt}
                          fallbackTitle={mod.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="space-y-2 min-w-0">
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
                                <CheckCircle2
                                  className="w-3.5 h-3.5 text-emerald-700"
                                  aria-hidden="true"
                                />
                                <span>Selesai</span>
                              </>
                            ) : (
                              <>
                                <Circle
                                  className="w-3.5 h-3.5 text-[#8E9B92]"
                                  aria-hidden="true"
                                />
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
          className="bg-white border border-[#E2E6DF] rounded-2xl p-6 sm:p-7 space-y-5 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#18221B]">
                Progres Penyelesaian Modul &amp; Aktivitas Belajar
              </h2>
              <p className="text-xs sm:text-sm text-[#526057]">
                {completedCount === 5
                  ? 'Target belajar 100% tercapai! Seluruh 5 tahapan masalah budidaya tanaman obat telah selesai dipelajari.'
                  : `Progres modul saat ini ${progressPct}%. Selesaikan ${5 - completedCount} modul lagi untuk mencapai target belajar 100%.`}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-lg font-bold text-emerald-800 tabular-nums">
                {progressPct}% ({completedCount}/5)
              </span>
              {hasAnyProgress && !confirmReset && (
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

          <div className="space-y-1.5">
            <div
              role="progressbar"
              aria-label="Persentase penyelesaian seluruh modul"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              className="relative h-3.5 w-full rounded-full bg-[#E8ECE6] overflow-hidden"
            >
              <div
                className="h-full bg-emerald-700 rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
              <div className="absolute inset-0 grid grid-cols-5 pointer-events-none">
                {[1, 2, 3, 4, 5].map((step) => (
                  <div
                    key={step}
                    className={step < 5 ? 'border-r border-white/60' : ''}
                  />
                ))}
              </div>
            </div>
            <div className="flex justify-between text-[11px] font-mono text-[#526057] tabular-nums">
              <span>0%</span>
              <span>20%</span>
              <span>40%</span>
              <span>60%</span>
              <span>80%</span>
              <span>100%</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1">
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
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-700 shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle className="w-4 h-4 text-[#9AA69E] shrink-0" aria-hidden="true" />
                  )}
                  <span className="truncate">{mod.title}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={onOpenAdventure3D}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium text-left transition-colors ${
                adventure3dCompleted
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-[#0F4C5C]/5 border-[#0F4C5C]/25 text-[#0F4C5C] hover:bg-[#0F4C5C]/10'
              }`}
            >
              {adventure3dCompleted ? (
                <CheckCircle2
                  className="w-4 h-4 text-emerald-700 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Gamepad2 className="w-4 h-4 text-[#0F4C5C] shrink-0" aria-hidden="true" />
              )}
              <span className="truncate">Game Petualangan 3D</span>
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E2E6DF] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#526057]">
          <span>
            Media Pembelajaran Interaktif (MPI) STEM · {MPI_CONFIG.subject} {MPI_CONFIG.gradePhase}
          </span>
          <span>
            {MPI_CONFIG.schoolName} · Topik: Budidaya Tanaman Obat Keluarga (TOGA)
          </span>
        </div>
      </footer>
    </div>
  );
};

