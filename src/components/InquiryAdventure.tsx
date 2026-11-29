import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  Droplets,
  FileText,
  FlaskConical,
  HelpCircle,
  PlusCircle,
  RotateCcw,
  Sprout,
  Star,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MPI_CONFIG } from '../config/mpiConfig';
import { MEDICINAL_PLANTS } from '../data/budidayaData';
import { InquiryState, LabTrialRecord, MissionStep } from '../types/mpi';
import { exportInquiryPdf } from '../utils/pdfExport';
import { playFeedbackTone } from '../utils/soundFx';
import { LabChartCanvas } from './LabChartCanvas';
import { MascotGuide } from './MascotGuide';

interface InquiryAdventureProps {
  state: InquiryState;
  onUpdateState: (updater: (prev: InquiryState) => InquiryState) => void;
  onResetAll: () => void;
  onBackHome: () => void;
}

const MISSION_TITLES: { step: MissionStep; short: string; badge: string }[] = [
  { step: 0, short: '0. Identitas', badge: 'Pelopor Kebun' },
  { step: 1, short: '1. Masalah', badge: 'Penyelidik TOGA' },
  { step: 2, short: '2. Konsep', badge: 'Pustakawan Herbal' },
  { step: 3, short: '3. Lab Maya', badge: 'Peneliti Lab Maya' },
  { step: 4, short: '4. Olah Data', badge: 'Analis Data' },
  { step: 5, short: '5. Solusi', badge: 'Perancang Kebun' },
  { step: 6, short: '6. Refleksi', badge: 'Penjaga Bijak' },
  { step: 7, short: '7. Evaluasi', badge: 'Juara TOGA' },
  { step: 8, short: '8. Unduh PDF', badge: 'Penjaga Alam Utama' },
];

export const InquiryAdventure: React.FC<InquiryAdventureProps> = ({
  state,
  onUpdateState,
  onResetAll,
  onBackHome,
}) => {
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  // Concept tab state in Misi 2
  const [conceptTab, setConceptTab] = useState<'pengertian' | 'jenis' | 'tahapan' | 'rujukan'>('pengertian');
  const [hintLevelM2, setHintLevelM2] = useState<Record<string, number>>({});

  // Lab Maya state in Misi 3
  const [labPlantId, setLabPlantId] = useState<string>('jahe');
  const [labHuskPct, setLabHuskPct] = useState<number>(30);
  const [labWaterMl, setLabWaterMl] = useState<number>(320);
  const [labDepthCm, setLabDepthCm] = useState<number>(6);
  const [labStageAnim, setLabStageAnim] = useState<'media' | 'tanam' | 'siram' | 'panen' | 'aplikasi'>('panen');
  const [recordFlash, setRecordFlash] = useState(false);

  // Evaluation hint state in Misi 7
  const [hintLevelM7, setHintLevelM7] = useState<Record<string, number>>({});

  const chartCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const currentStep = state.currentStep;
  const activePlantParam =
    MPI_CONFIG.labParameters.plants.find((p) => p.id === labPlantId) ||
    MPI_CONFIG.labParameters.plants[0];

  /*
   * MODEL ILMIAH LAB MAYA PRAKARYA (SMP KELAS VIII):
   * 1. Porositas (%) = 28 + 1.15 * SekamBakar(%) -> rentang wajar 28% - 85%.
   * 2. Kesesuaian Air (WaterScore) = 100 - |WaterMl - IdealWaterMl| * 0.25.
   * 3. Kesesuaian Media (HuskScore) = 100 - |HuskPct - IdealHuskPct| * 1.4.
   * 4. Kesesuaian Kedalaman (DepthScore) = 100 - |DepthCm - IdealDepthCm| * 8.
   * 5. Skor Mutu Tanaman (%) = rata-rata terbobot (0.40*Water + 0.35*Husk + 0.25*Depth), dibatasi 20%..99%.
   * 6. Estimasi Hasil Panen Simulasi (gram) = MaxYield * (SkorMutu / 100).
   */
  const simPorosity = Math.min(88, Math.round(28 + labHuskPct * 1.15));
  const waterScore = Math.max(15, 100 - Math.abs(labWaterMl - activePlantParam.idealWaterMl) * 0.26);
  const huskScore = Math.max(20, 100 - Math.abs(labHuskPct - activePlantParam.idealHuskPct) * 1.45);
  const depthScore = Math.max(20, 100 - Math.abs(labDepthCm - activePlantParam.idealDepthCm) * 8);
  const simQuality = Math.min(
    99,
    Math.max(20, Math.round(waterScore * 0.4 + huskScore * 0.35 + depthScore * 0.25))
  );
  const simYieldGram = Math.round(activePlantParam.maxYieldGram * (simQuality / 100));

  const earnedBadges = MISSION_TITLES.filter((m) =>
    state.completedSteps.includes(m.step)
  ).map((m) => m.badge);

  const levelLabel =
    state.points >= 180
      ? 'Penjaga Alam Utama'
      : state.points >= 120
      ? 'Ahli Tanaman Obat'
      : state.points >= 60
      ? 'Perawat Kebun'
      : 'Tunas Muda';

  const progressPct = Math.round((state.completedSteps.length / 8) * 100);

  const validateStep = (step: MissionStep): string | null => {
    if (step === 0) {
      if (!state.studentName.trim()) return 'Tuliskan nama lengkapmu terlebih dahulu.';
      if (!state.studentClass.trim()) return 'Tuliskan kelasmu (misal: VIII A).';
      if (!state.studentAbsent.trim()) return 'Tuliskan nomor absenmu.';
      return null;
    }
    if (step === 1) {
      if (state.m1Question.trim().length < 8)
        return 'Tuliskan pertanyaan penyelidikanmu minimal 8 karakter.';
      if (state.m1Hypothesis.trim().length < 8)
        return 'Tuliskan dugaan awal (hipotesis) minimal 8 karakter.';
      return null;
    }
    if (step === 2) {
      const unanswered = MPI_CONFIG.matchingConcepts.some(
        (item) => !state.m2MatchingAnswers[item.id]
      );
      if (unanswered) return 'Jawab ketiga pasangan konsep tanaman obat terlebih dahulu.';
      return null;
    }
    if (step === 3) {
      if (state.m3Trials.length < 3)
        return `Rekam minimal 3 percobaan di Lab Maya (saat ini baru ${state.m3Trials.length}/3 percobaan).`;
      if (!state.m3VarFree.trim() || !state.m3VarDependent.trim() || !state.m3VarControl.trim())
        return 'Lengkapi isian Variabel Bebas, Variabel Terikat, dan Variabel Kontrol.';
      if (state.m3Notes.trim().length < 8)
        return 'Tuliskan catatan pengamatan hasil percobaanmu.';
      return null;
    }
    if (step === 4) {
      if (state.m4PatternInterpretation.trim().length < 10)
        return 'Tuliskan interpretasi pola grafik dan data percobaanmu.';
      return null;
    }
    if (step === 5) {
      if (!state.m5TargetPlant.trim()) return 'Pilih tanaman obat untuk rancangan solusi kebun.';
      if (state.m5DesignPlan.trim().length < 10) return 'Jelaskan rancangan budidaya dan aplikasinya.';
      if (state.m5ScientificReason.trim().length < 8) return 'Tuliskan alasan ilmiah rancanganmu.';
      if (state.m5Prediction.trim().length < 8) return 'Tuliskan prediksi hasil rancanganmu.';
      return null;
    }
    if (step === 6) {
      if (state.m6Conclusion.trim().length < 10) return 'Tuliskan kesimpulan terhadap hipotesis awal.';
      if (state.m6DailyLifeLink.trim().length < 8) return 'Tuliskan kaitan dengan kehidupan sehari-hari.';
      if (state.m6Reflection.trim().length < 8) return 'Tuliskan refleksi dirimu setelah belajar.';
      return null;
    }
    if (step === 7) {
      if (!state.m7Submitted)
        return 'Tekan tombol "Periksa Jawaban Evaluasi" sebelum melanjutkan ke rekap & PDF.';
      return null;
    }
    return null;
  };

  const goToStep = (target: MissionStep) => {
    setValidationError(null);
    onUpdateState((prev) => ({ ...prev, currentStep: target }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextMission = () => {
    const err = validateStep(currentStep);
    if (err) {
      setValidationError(err);
      playFeedbackTone('hint', isMuted);
      return;
    }
    setValidationError(null);
    playFeedbackTone('success', isMuted);
    onUpdateState((prev) => {
      const alreadyDone = prev.completedSteps.includes(currentStep);
      const nextCompleted = alreadyDone
        ? prev.completedSteps
        : [...prev.completedSteps, currentStep];
      const nextStep = (currentStep < 8 ? currentStep + 1 : 8) as MissionStep;
      return {
        ...prev,
        completedSteps: nextCompleted,
        points: alreadyDone ? prev.points : prev.points + 25,
        currentStep: nextStep,
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordLabTrial = () => {
    const nextNum = state.m3Trials.length + 1;
    const trial: LabTrialRecord = {
      id: `trial-${Date.now()}`,
      trialNumber: nextNum,
      plantName: activePlantParam.name.split(' (')[0],
      huskPct: labHuskPct,
      waterMl: labWaterMl,
      depthCm: labDepthCm,
      porosityPct: simPorosity,
      qualityScore: simQuality,
      estimatedYieldGram: simYieldGram,
      applicationProduct: activePlantParam.application,
    };
    onUpdateState((prev) => ({
      ...prev,
      m3Trials: [...prev.m3Trials, trial],
      points: prev.points + 10,
    }));
    playFeedbackTone('record', isMuted);
    setRecordFlash(true);
    setTimeout(() => setRecordFlash(false), 600);
  };

  const handleDeleteTrial = (id: string) => {
    onUpdateState((prev) => {
      const filtered = prev.m3Trials
        .filter((t) => t.id !== id)
        .map((t, idx) => ({ ...t, trialNumber: idx + 1 }));
      return { ...prev, m3Trials: filtered };
    });
  };

  const handleCheckMatching = () => {
    const allAnswered = MPI_CONFIG.matchingConcepts.every(
      (item) => Boolean(state.m2MatchingAnswers[item.id])
    );
    if (!allAnswered) {
      setValidationError('Pilih jawaban untuk seluruh 3 konsep sebelum memeriksa.');
      playFeedbackTone('hint', isMuted);
      return;
    }
    setValidationError(null);
    onUpdateState((prev) => ({ ...prev, m2Checked: true }));
    const correctCount = MPI_CONFIG.matchingConcepts.filter(
      (item) => state.m2MatchingAnswers[item.id] === item.correctAnswer
    ).length;
    playFeedbackTone(
      correctCount === MPI_CONFIG.matchingConcepts.length ? 'success' : 'hint',
      isMuted
    );
  };

  const handleSubmitEvaluation = () => {
    const allAnswered = MPI_CONFIG.evaluationQuestions.every(
      (q) => Boolean(state.m7Answers[q.id])
    );
    if (!allAnswered) {
      setValidationError('Jawab seluruh 5 soal evaluasi terlebih dahulu.');
      playFeedbackTone('hint', isMuted);
      return;
    }
    setValidationError(null);
    const correctCount = MPI_CONFIG.evaluationQuestions.filter(
      (q) => state.m7Answers[q.id] === q.correctId
    ).length;
    const score = Math.round((correctCount / MPI_CONFIG.evaluationQuestions.length) * 100);
    onUpdateState((prev) => ({
      ...prev,
      m7Submitted: true,
      m7Score: score,
      points: prev.m7Submitted ? prev.points : prev.points + Math.round(score / 2),
    }));
    playFeedbackTone(score >= 60 ? 'success' : 'hint', isMuted);
  };

  const avgQuality =
    state.m3Trials.length > 0
      ? Math.round(
          state.m3Trials.reduce((acc, t) => acc + t.qualityScore, 0) /
            state.m3Trials.length
        )
      : 0;
  const avgYield =
    state.m3Trials.length > 0
      ? Math.round(
          state.m3Trials.reduce((acc, t) => acc + t.estimatedYieldGram, 0) /
            state.m3Trials.length
        )
      : 0;
  const bestTrial =
    state.m3Trials.length > 0
      ? [...state.m3Trials].sort((a, b) => b.qualityScore - a.qualityScore)[0]
      : null;

  const textScaleClass = largeText ? 'text-base sm:text-[17px]' : 'text-sm sm:text-[15px]';

  return (
    <div className={`min-h-screen flex flex-col bg-[#F7F8F5] text-[#18221B] ${textScaleClass}`}>
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#F7F8F5]/95 backdrop-blur-sm border-b border-[#E2E6DF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm font-medium text-[#18221B] bg-white border border-[#D4DBD0] rounded-lg hover:bg-[#EEF2EC] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-800" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>

          <div className="hidden sm:flex items-center gap-4 text-xs font-medium text-[#36443B]">
            <span className="inline-flex items-center gap-1 font-mono font-semibold text-amber-800 tabular-nums">
              <Star className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
              {state.points} Poin
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-emerald-800">{levelLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{progressPct}%</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLargeText((v) => !v)}
              title="Perbesar atau normalkan ukuran teks"
              className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-white border border-[#D4DBD0] text-[#18221B] hover:bg-[#EEF2EC] whitespace-nowrap"
            >
              {largeText ? 'A-' : 'A+'} Teks
            </button>
            <button
              type="button"
              onClick={() => setIsMuted((v) => !v)}
              aria-label={isMuted ? 'Aktifkan suara' : 'Bisukan suara'}
              className="p-1.5 rounded-lg bg-white border border-[#D4DBD0] text-[#18221B] hover:bg-[#EEF2EC]"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-[#526057]" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Mission Stepper & Progress Map */}
        <section className="bg-white border border-[#E2E6DF] rounded-xl p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="font-semibold text-[#18221B]">
              Peta Misi Petualangan Penjaga Alam · {MPI_CONFIG.schoolName}
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono font-semibold text-emerald-800 tabular-nums">
                {state.completedSteps.length}/8 Misi Selesai ({progressPct}%)
              </span>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#4A584F] bg-[#F7F8F5] border border-[#DCE2D8] rounded-md hover:text-[#18221B]"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Mulai Ulang</span>
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onResetAll();
                      setConfirmReset(false);
                      setValidationError(null);
                    }}
                    className="px-2.5 py-1 text-xs font-semibold text-white bg-red-700 rounded-md hover:bg-red-800"
                  >
                    Ya, Hapus Jawaban
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2.5 py-1 text-xs font-medium text-[#36443B] bg-[#F2F5F0] rounded-md"
                  >
                    Batal
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Stepper Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {MISSION_TITLES.map((m) => {
              const isDone = state.completedSteps.includes(m.step);
              const isCurrent = currentStep === m.step;
              const maxUnlocked = Math.min(8, state.completedSteps.length);
              const canJump = isDone || m.step <= maxUnlocked;
              return (
                <button
                  key={m.step}
                  type="button"
                  disabled={!canJump}
                  onClick={() => goToStep(m.step)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    isCurrent
                      ? 'bg-[#18221B] text-white border-[#18221B]'
                      : isDone
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                      : canJump
                      ? 'bg-white text-[#36443B] border-[#DCE2D8] hover:border-emerald-700'
                      : 'bg-[#F3F4F1] text-[#8E9B92] border-[#E2E6DF] cursor-not-allowed'
                  }`}
                >
                  {isDone && <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />}
                  <span>{m.short}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* ===================== MISI 0: PEMBUKA & IDENTITAS ===================== */}
        {currentStep === 0 && (
          <section className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-7 space-y-6">
            <MascotGuide
              subtitle="Misi 0 · Pembuka Petualangan"
              message={`Halo Penjaga Alam ${MPI_CONFIG.schoolName}! Aku ${MPI_CONFIG.mascotName}. Selama ${MPI_CONFIG.durationLabel}, kita akan menyelidiki rahasia budidaya tanaman obat berkhasiat hingga membuat produk olahannya. Isi identitasmu dulu sebelum berangkat!`}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-xl font-bold text-[#18221B]">
                  Identitas Penjelajah (Siswa)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="student-name" className="block text-xs font-semibold text-[#36443B] mb-1">
                      Nama Lengkap Siswa *
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      placeholder="Contoh: Siti Aisyah"
                      value={state.studentName}
                      onChange={(e) =>
                        onUpdateState((prev) => ({ ...prev, studentName: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm focus:outline-2 focus:outline-emerald-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="student-class" className="block text-xs font-semibold text-[#36443B] mb-1">
                      Kelas *
                    </label>
                    <input
                      id="student-class"
                      type="text"
                      placeholder="Contoh: VIII A"
                      value={state.studentClass}
                      onChange={(e) =>
                        onUpdateState((prev) => ({ ...prev, studentClass: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm focus:outline-2 focus:outline-emerald-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="student-absent" className="block text-xs font-semibold text-[#36443B] mb-1">
                      Nomor Absen *
                    </label>
                    <input
                      id="student-absent"
                      type="text"
                      placeholder="Contoh: 14"
                      value={state.studentAbsent}
                      onChange={(e) =>
                        onUpdateState((prev) => ({ ...prev, studentAbsent: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm font-mono tabular-nums focus:outline-2 focus:outline-emerald-700"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="session-date" className="block text-xs font-semibold text-[#36443B] mb-1">
                      Tanggal Belajar (Otomatis)
                    </label>
                    <input
                      id="session-date"
                      type="text"
                      readOnly
                      value={state.sessionDate}
                      className="w-full px-3.5 py-2 rounded-lg border border-[#E2E6DF] bg-[#F2F5F0] text-sm text-[#526057]"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#F7F8F5] border border-[#E2E6DF] rounded-xl p-5 space-y-3">
                <div className="text-xs font-semibold text-emerald-800">
                  {MPI_CONFIG.subject} · {MPI_CONFIG.gradePhase} · {MPI_CONFIG.durationLabel}
                </div>
                <h3 className="text-lg font-bold text-[#18221B]">
                  Tujuan Pembelajaran Hari Ini
                </h3>
                <ol className="space-y-2.5">
                  {MPI_CONFIG.learningObjectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#36443B]">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-700 text-white font-mono text-[11px] font-semibold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        )}

        {/* ===================== MISI 1: TEMUKAN MASALAH ===================== */}
        {currentStep === 1 && (
          <section className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-7 space-y-6">
            <MascotGuide
              subtitle="Misi 1 · Temukan Masalah"
              mood="thinking"
              message="Di halaman belakang SMPN 2 Panti ada lahan kosong yang sering tergenang saat hujan, padahal sekolah ingin membangun Apotek Hidup (TOGA) untuk pertolongan pertama. Mengapa rimpang jahe bisa busuk jika asal tanam?"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 bg-[#FAFBF9] border border-[#E2E6DF] rounded-xl p-5 space-y-3">
                <h2 className="text-lg font-bold text-[#18221B]">
                  Fenomena Kontekstual Kebun Sekolah
                </h2>
                <p className="text-sm text-[#36443B] leading-relaxed">
                  Kelompok Prakarya Kelas VIII mencoba menanam bibit jahe merah dan lidah buaya langsung ke tanah liat padat tanpa sekam bakar dan menyiramnya dua kali sehari dalam jumlah banyak. Dua minggu kemudian, bibit jahe berbau busuk dan pelepah lidah buaya melunak.
                </p>
                <div className="p-3.5 rounded-lg bg-white border border-[#E2E6DF] text-xs text-[#4A584F] space-y-1">
                  <div className="font-semibold text-[#18221B]">Pertanyaan Pemantik:</div>
                  <p>
                    1. Apa sebenarnya yang membedakan tanaman obat berkhasiat dengan tanaman biasa?
                    <br />
                    2. Bagaimana pengaruh porositas media tanam dan jumlah air terhadap pertumbuhan tanaman obat?
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div>
                  <label htmlFor="m1-question" className="block text-xs font-semibold text-[#18221B] mb-1">
                    Pertanyaan Penyelidikanmu (Rumusan Masalah) *
                  </label>
                  <textarea
                    id="m1-question"
                    rows={3}
                    placeholder="Contoh: Bagaimana pengaruh campuran sekam bakar dan jumlah air siraman terhadap pertumbuhan rimpang jahe?"
                    value={state.m1Question}
                    onChange={(e) =>
                      onUpdateState((prev) => ({ ...prev, m1Question: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm focus:outline-2 focus:outline-emerald-700"
                  />
                </div>
                <div>
                  <label htmlFor="m1-hypothesis" className="block text-xs font-semibold text-[#18221B] mb-1">
                    Dugaan Awalmu (Hipotesis) *
                  </label>
                  <textarea
                    id="m1-hypothesis"
                    rows={3}
                    placeholder="Contoh: Jika media tanam ditambah sekam bakar agar berpori dan penyiraman tidak berlebihan, maka rimpang tidak membusuk dan tumbuh subur."
                    value={state.m1Hypothesis}
                    onChange={(e) =>
                      onUpdateState((prev) => ({ ...prev, m1Hypothesis: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm focus:outline-2 focus:outline-emerald-700"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===================== MISI 2: PELAJARI KONSEP ===================== */}
        {currentStep === 2 && (
          <section className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-7 space-y-6">
            <MascotGuide
              subtitle="Misi 2 · Pelajari Konsep & Fakta Sains"
              message="Pelajari terlebih dahulu pengertian tanaman obat, ragam jenis tanaman berkhasiat, tahapan budidayanya, lalu lengkapi aktivitas menjodohkan konsep di bagian bawah!"
            />

            {/* Interactive Concept Tabs */}
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5 p-1 bg-[#F2F5F0] rounded-lg w-fit">
                {[
                  { id: 'pengertian', label: '1. Pengertian Tanaman Obat' },
                  { id: 'jenis', label: '2. Jenis & Senyawa Aktif' },
                  { id: 'tahapan', label: '3. Alur Tanam hingga Aplikasi' },
                  { id: 'rujukan', label: '4. Fakta Sains & Rujukan' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() =>
                      setConceptTab(
                        tab.id as 'pengertian' | 'jenis' | 'tahapan' | 'rujukan'
                      )
                    }
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                      conceptTab === tab.id
                        ? 'bg-white text-[#18221B] shadow-sm'
                        : 'text-[#526057] hover:text-[#18221B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {conceptTab === 'pengertian' && (
                <div className="p-5 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF] space-y-3">
                  <h2 className="text-lg font-bold text-[#18221B]">
                    Pengertian Tanaman Obat Berkhasiat &amp; TOGA
                  </h2>
                  <p className="text-sm text-[#36443B] leading-relaxed">
                    <strong>Tanaman obat</strong> adalah segala jenis tumbuhan yang sebagian atau seluruh organ tubuhnya (akar, rimpang, batang, daun, bunga, atau buah) mengandung <strong>senyawa bioaktif alami</strong> yang berfungsi menjaga daya tahan tubuh, mencegah penyakit, maupun membantu penyembuhan. Jika dibudidayakan di pekarangan rumah atau sekolah untuk kebutuhan pertolongan pertama keluarga, tanaman ini disebut <strong>TOGA (Tanaman Obat Keluarga)</strong>.
                  </p>
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                    <strong>Waspada Miskonsepsi:</strong> {MPI_CONFIG.misconceptions[0]}
                  </div>
                </div>
              )}

              {conceptTab === 'jenis' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {MEDICINAL_PLANTS.map((plant) => (
                    <div
                      key={plant.id}
                      className="p-4 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF] space-y-1.5"
                    >
                      <div className="text-xs font-semibold text-emerald-800">
                        Organ: {plant.usedPart} · Panen: {plant.harvestMonths}
                      </div>
                      <h3 className="text-base font-bold text-[#18221B]">{plant.name}</h3>
                      <div className="text-xs italic text-[#526057]">{plant.latinName}</div>
                      <p className="text-xs text-[#36443B] pt-1">
                        <strong>Senyawa Aktif:</strong> {plant.activeCompound}
                      </p>
                      <p className="text-xs text-[#4A584F]">
                        <strong>Khasiat:</strong> {plant.benefit}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {conceptTab === 'tahapan' && (
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                  {[
                    {
                      step: '1. Media Tanam',
                      desc: 'Campuran tanah gembur, kompos, dan sekam bakar agar berpori dan pH 6,0–7,0.',
                    },
                    {
                      step: '2. Penanaman',
                      desc: 'Lubang 5–8 cm untuk rimpang; mata tunas menghadap atas; jarak tanam teratur.',
                    },
                    {
                      step: '3. Perawatan',
                      desc: 'Siram terukur sesuai jenis tanaman, pasang mulsa, dan pakai pestisida nabati.',
                    },
                    {
                      step: '4. Pemanenan',
                      desc: 'Rimpang dipanen umur 8–10 bulan saat daun menguning; daun dipetik segar.',
                    },
                    {
                      step: '5. Pengaplikasian',
                      desc: 'Cuci bersih, keringkan ≤45°C menjadi simplisia, jamu hangat, atau gel antiseptik.',
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="p-4 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF] space-y-1.5"
                    >
                      <div className="text-sm font-bold text-emerald-800">{item.step}</div>
                      <p className="text-xs text-[#36443B] leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {conceptTab === 'rujukan' && (
                <div className="p-5 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF] space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#18221B]">
                    <BookOpen className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    <span>Fakta Sains &amp; Sumber Rujukan Resmi</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[#36443B]">
                    {MPI_CONFIG.scientificReferences.map((ref, i) => (
                      <li key={i}>{ref}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Interactive Concept Matching Activity */}
            <div className="pt-4 border-t border-[#E2E6DF] space-y-4">
              <h3 className="text-base font-bold text-[#18221B]">
                Aktivitas Pemahaman Konsep (Wajib Diisi)
              </h3>

              <div className="space-y-4">
                {MPI_CONFIG.matchingConcepts.map((item, idx) => {
                  const chosen = state.m2MatchingAnswers[item.id];
                  const isCorrect = chosen === item.correctAnswer;
                  const hLevel = hintLevelM2[item.id] || 0;
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF] space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#18221B]">
                          {idx + 1}. {item.prompt}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setHintLevelM2((prev) => ({
                              ...prev,
                              [item.id]: Math.min(2, (prev[item.id] || 0) + 1),
                            }))
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 hover:underline shrink-0"
                        >
                          <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Petunjuk {hLevel > 0 ? `(${hLevel}/2)` : ''}</span>
                        </button>
                      </div>

                      {hLevel >= 1 && (
                        <div className="p-2.5 rounded-lg bg-sky-50 border border-sky-200 text-xs text-sky-900">
                          <strong>Petunjuk 1:</strong> {item.hint1}
                          {hLevel >= 2 && (
                            <div className="mt-1">
                              <strong>Petunjuk 2:</strong> {item.hint2}
                            </div>
                          )}
                        </div>
                      )}

                      <div className="space-y-1.5">
                        {item.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              onUpdateState((prev) => ({
                                ...prev,
                                m2Checked: false,
                                m2MatchingAnswers: {
                                  ...prev.m2MatchingAnswers,
                                  [item.id]: opt,
                                },
                              }))
                            }
                            className={`w-full text-left px-3 py-2 rounded-lg text-xs sm:text-sm border transition-colors ${
                              chosen === opt
                                ? 'bg-emerald-700 text-white border-emerald-700'
                                : 'bg-white text-[#36443B] border-[#DCE2D8] hover:border-emerald-600'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>

                      {state.m2Checked && (
                        <div
                          className={`p-2.5 rounded-lg text-xs flex items-start gap-2 ${
                            isCorrect
                              ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                              : 'bg-amber-50 border border-amber-200 text-amber-900'
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                          ) : (
                            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                          )}
                          <span>
                            {isCorrect
                              ? item.feedback
                              : 'Belum tepat. Gunakan tombol Petunjuk di atas lalu perbaiki pilihanmu.'}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleCheckMatching}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-[#18221B] bg-[#EEF2EC] border border-[#D4DBD0] hover:bg-[#E2E8DF]"
              >
                Periksa Pemahaman Konsep
              </button>
            </div>
          </section>
        )}

        {/* ===================== MISI 3: LAB MAYA PRAKARYA ===================== */}
        {currentStep === 3 && (
          <section className="space-y-6">
            <MascotGuide
              subtitle="Misi 3 · Lab Maya Budidaya & Pengaplikasian Tanaman Obat"
              message="Selamat datang di Lab Maya Prakarya! Ubah variabel media sekam bakar, kedalaman tanam, dan volume penyiraman untuk mengamati gerak menanam, menyiram, memanen, hingga pengaplikasiannya. Rekam minimal 3 percobaan berbeda ke tabel!"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Stage: Virtual Lab Simulation Canvas */}
              <div className="lg:col-span-7 bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    <h2 className="text-lg font-bold text-[#18221B]">
                      Simulasi Siklus Budidaya (Data Simulasi)
                    </h2>
                  </div>

                  {/* Interactive Stage Selector: Media -> Tanam -> Siram -> Panen -> Aplikasi */}
                  <div className="flex flex-wrap gap-1 p-1 bg-[#F2F5F0] rounded-lg">
                    {(
                      [
                        { id: 'media', label: '1. Media' },
                        { id: 'tanam', label: '2. Tanam' },
                        { id: 'siram', label: '3. Siram' },
                        { id: 'panen', label: '4. Panen' },
                        { id: 'aplikasi', label: '5. Aplikasi' },
                      ] as const
                    ).map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setLabStageAnim(st.id)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                          labStageAnim === st.id
                            ? 'bg-white text-[#18221B] shadow-sm'
                            : 'text-[#526057] hover:text-[#18221B]'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Animated SVG Lab Visual Stage */}
                <div className="bg-[#FAFBF9] border border-[#E2E6DF] rounded-xl p-4 flex flex-col items-center">
                  <svg
                    viewBox="0 0 420 220"
                    className="w-full max-w-[440px] h-auto"
                    role="img"
                    aria-label="Simulasi Lab Maya budidaya tanaman obat"
                  >
                    {/* Sky / Backdrop */}
                    <rect x="0" y="0" width="420" height="115" fill="#F0F9FF" rx="8" />
                    {/* Sun */}
                    <circle cx="370" cy="36" r="18" fill="#FDE047" />
                    {/* Soil Bed */}
                    <rect x="0" y="115" width="420" height="105" fill="#6B4F35" rx="6" />
                    {/* Roasted Husk speckles proportional to labHuskPct */}
                    {Array.from({ length: Math.round(labHuskPct / 2) }).map((_, i) => (
                      <circle
                        key={i}
                        cx={25 + ((i * 37) % 370)}
                        cy={128 + ((i * 23) % 72)}
                        r="2.5"
                        fill="#1F2937"
                        opacity="0.7"
                      />
                    ))}

                    {/* Stage-specific Visuals */}
                    {labStageAnim === 'media' && (
                      <g>
                        <rect x="130" y="125" width="160" height="80" fill="#463222" rx="4" stroke="#A8896D" strokeWidth="2" />
                        <text x="210" y="155" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
                          Sekam Bakar: {labHuskPct}%
                        </text>
                        <text x="210" y="176" textAnchor="middle" fill="#FDE68A" fontSize="11">
                          Porositas Tanah: {simPorosity}%
                        </text>
                      </g>
                    )}

                    {labStageAnim === 'tanam' && (
                      <g>
                        {/* Planting Hole */}
                        <rect
                          x="185"
                          y="115"
                          width="50"
                          height={Math.min(80, labDepthCm * 5.2)}
                          fill="#3B2818"
                          stroke="#D6D3C9"
                          strokeDasharray="3 2"
                        />
                        {/* Rhizome / Cutting */}
                        <ellipse
                          cx="210"
                          cy={115 + Math.min(80, labDepthCm * 5.2) - 10}
                          rx="16"
                          ry="8"
                          fill="#D97706"
                        />
                        <path
                          d={`M 210 ${115 + Math.min(80, labDepthCm * 5.2) - 18} L 210 ${115 + Math.min(80, labDepthCm * 5.2) - 34} L 218 ${115 + Math.min(80, labDepthCm * 5.2) - 24} Z`}
                          fill="#22C55E"
                        />
                        <text x="210" y="96" textAnchor="middle" fill="#18221B" fontSize="11" fontWeight="600">
                          Kedalaman Lubang: {labDepthCm} cm (Mata Tunas ke Atas)
                        </text>
                      </g>
                    )}

                    {labStageAnim === 'siram' && (
                      <g>
                        {/* Growing Plant */}
                        <line x1="210" y1="118" x2="210" y2="55" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
                        <path d="M 210 85 C 185 70 165 80 160 92 C 180 96 196 92 210 85 Z" fill="#15803D" />
                        <path d="M 210 70 C 235 55 255 65 260 77 C 240 81 224 77 210 70 Z" fill="#166534" />
                        {/* Watering Can & Droplets */}
                        <g fill="#0284C7">
                          <circle cx="170" cy="48" r="3" />
                          <circle cx="182" cy="60" r="3" />
                          <circle cx="192" cy="72" r="3" />
                          <circle cx="176" cy="82" r="3" />
                        </g>
                        <text x="210" y="34" textAnchor="middle" fill="#0369A1" fontSize="11" fontWeight="600">
                          Volume Penyiraman: {labWaterMl} mL/hari
                        </text>
                      </g>
                    )}

                    {(labStageAnim === 'panen' || labStageAnim === 'aplikasi') && (
                      <g>
                        {/* Mature Healthy or Stressed Plant */}
                        {(() => {
                          const leafCol = simQuality >= 75 ? '#15803D' : simQuality >= 55 ? '#65A30D' : '#CA8A04';
                          const stemH = 38 + (simQuality / 100) * 48;
                          return (
                            <g>
                              <line x1="210" y1="118" x2="210" y2={118 - stemH} stroke={leafCol} strokeWidth="5" strokeLinecap="round" />
                              <path d={`M 210 ${118 - stemH * 0.4} C 180 ${118 - stemH * 0.6} 158 ${118 - stemH * 0.45} 150 ${118 - stemH * 0.25} C 175 ${118 - stemH * 0.2} 195 ${118 - stemH * 0.3} 210 ${118 - stemH * 0.4} Z`} fill={leafCol} />
                              <path d={`M 210 ${118 - stemH * 0.65} C 240 ${118 - stemH * 0.85} 262 ${118 - stemH * 0.7} 270 ${118 - stemH * 0.5} C 245 ${118 - stemH * 0.45} 225 ${118 - stemH * 0.55} 210 ${118 - stemH * 0.65} Z`} fill={leafCol} />
                              {/* Underground Rhizome / Root Yield */}
                              <ellipse cx="210" cy="148" rx={14 + (simQuality / 100) * 18} ry="12" fill="#D97706" />
                              <ellipse cx="192" cy="154" rx="10" ry="7" fill="#B45309" />
                              <ellipse cx="228" cy="153" rx="11" ry="7" fill="#B45309" />
                            </g>
                          );
                        })()}
                        {labStageAnim === 'aplikasi' && (
                          <g>
                            <rect x="305" y="54" width="90" height="50" rx="8" fill="#FFFFFF" stroke="#15803D" strokeWidth="2" />
                            <text x="350" y="75" textAnchor="middle" fill="#15803D" fontSize="10" fontWeight="700">
                              PRODUK OLAHAN
                            </text>
                            <text x="350" y="91" textAnchor="middle" fill="#18221B" fontSize="9.5">
                              {activePlantParam.part} → Olahan
                            </text>
                          </g>
                        )}
                      </g>
                    )}
                  </svg>

                  <div className="mt-3 w-full grid grid-cols-3 gap-2.5 text-center">
                    <div className="p-2.5 rounded-lg bg-white border border-[#E2E6DF]">
                      <div className="text-[11px] text-[#526057]">Porositas Tanah</div>
                      <div className="font-mono text-base font-bold text-[#18221B] tabular-nums">
                        {simPorosity}%
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white border border-[#E2E6DF]">
                      <div className="text-[11px] text-[#526057]">Skor Mutu Simulasi</div>
                      <div
                        className={`font-mono text-base font-bold tabular-nums ${
                          simQuality >= 75 ? 'text-emerald-800' : 'text-amber-700'
                        }`}
                      >
                        {simQuality}%
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white border border-[#E2E6DF]">
                      <div className="text-[11px] text-[#526057]">Hasil Simulasi</div>
                      <div className="font-mono text-base font-bold text-sky-800 tabular-nums">
                        {simYieldGram} g
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visible Simulation Assumptions */}
                <div className="p-3.5 rounded-lg bg-[#F7F8F5] border border-[#E2E6DF] space-y-1">
                  <div className="text-xs font-bold text-[#18221B]">
                    Asumsi &amp; Keterbatasan Simulasi (Data Simulasi):
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-[#4A584F]">
                    {MPI_CONFIG.labAssumptions.map((a, idx) => (
                      <li key={idx}>{a}</li>
                    ))}
                  </ul>
                </div>

                {/* Recorded Data Table */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#18221B]">
                      Tabel Data Percobaan (Data Simulasi · {state.m3Trials.length}/3 minimal)
                    </h3>
                  </div>
                  <div className="overflow-x-auto border border-[#E2E6DF] rounded-lg">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#F2F5F0] text-[#18221B]">
                        <tr>
                          <th className="px-2.5 py-2">Uji</th>
                          <th className="px-2.5 py-2">Tanaman</th>
                          <th className="px-2.5 py-2">Sekam</th>
                          <th className="px-2.5 py-2">Air</th>
                          <th className="px-2.5 py-2">Dalam</th>
                          <th className="px-2.5 py-2">Mutu</th>
                          <th className="px-2.5 py-2">Panen</th>
                          <th className="px-2.5 py-2">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E6DF] bg-white">
                        {state.m3Trials.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="px-3 py-4 text-center text-[#526057]">
                              Belum ada data. Atur variabel di sebelah kanan lalu klik "Rekam Data Percobaan".
                            </td>
                          </tr>
                        ) : (
                          state.m3Trials.map((t) => (
                            <tr key={t.id}>
                              <td className="px-2.5 py-2 font-mono tabular-nums">{t.trialNumber}</td>
                              <td className="px-2.5 py-2 font-medium">{t.plantName}</td>
                              <td className="px-2.5 py-2 font-mono tabular-nums">{t.huskPct}%</td>
                              <td className="px-2.5 py-2 font-mono tabular-nums">{t.waterMl} mL</td>
                              <td className="px-2.5 py-2 font-mono tabular-nums">{t.depthCm} cm</td>
                              <td className="px-2.5 py-2 font-mono font-semibold text-emerald-800 tabular-nums">
                                {t.qualityScore}%
                              </td>
                              <td className="px-2.5 py-2 font-mono tabular-nums">{t.estimatedYieldGram} g</td>
                              <td className="px-2.5 py-2">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteTrial(t.id)}
                                  aria-label={`Hapus percobaan ${t.trialNumber}`}
                                  className="text-red-700 hover:text-red-900 p-1"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Right Control & Variable Inputs */}
              <div className="lg:col-span-5 space-y-5">
                <div className="bg-white border border-[#E2E6DF] rounded-xl p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-sky-700" aria-hidden="true" />
                    <h3 className="text-base font-bold text-[#18221B]">
                      Kontrol Variabel Lab Maya
                    </h3>
                  </div>

                  <div>
                    <label htmlFor="lab-plant-select" className="block text-xs font-semibold text-[#36443B] mb-1">
                      Pilih Jenis Tanaman Obat
                    </label>
                    <select
                      id="lab-plant-select"
                      value={labPlantId}
                      onChange={(e) => setLabPlantId(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm"
                    >
                      {MPI_CONFIG.labParameters.plants.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                    <div className="text-[11px] text-[#526057] mt-1">
                      Pengaplikasian: <strong>{activePlantParam.application}</strong>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <label htmlFor="lab-husk-slider">Proporsi Sekam Bakar</label>
                      <span className="font-mono tabular-nums font-semibold">{labHuskPct}%</span>
                    </div>
                    <input
                      id="lab-husk-slider"
                      type="range"
                      min={MPI_CONFIG.labParameters.sliders.huskPct.min}
                      max={MPI_CONFIG.labParameters.sliders.huskPct.max}
                      step={MPI_CONFIG.labParameters.sliders.huskPct.step}
                      value={labHuskPct}
                      onChange={(e) => setLabHuskPct(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <label htmlFor="lab-water-slider">Volume Penyiraman Harian</label>
                      <span className="font-mono tabular-nums font-semibold">{labWaterMl} mL/hari</span>
                    </div>
                    <input
                      id="lab-water-slider"
                      type="range"
                      min={MPI_CONFIG.labParameters.sliders.waterMl.min}
                      max={MPI_CONFIG.labParameters.sliders.waterMl.max}
                      step={MPI_CONFIG.labParameters.sliders.waterMl.step}
                      value={labWaterMl}
                      onChange={(e) => setLabWaterMl(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <label htmlFor="lab-depth-slider">Kedalaman Lubang Tanam</label>
                      <span className="font-mono tabular-nums font-semibold">{labDepthCm} cm</span>
                    </div>
                    <input
                      id="lab-depth-slider"
                      type="range"
                      min={MPI_CONFIG.labParameters.sliders.depthCm.min}
                      max={MPI_CONFIG.labParameters.sliders.depthCm.max}
                      step={MPI_CONFIG.labParameters.sliders.depthCm.step}
                      value={labDepthCm}
                      onChange={(e) => setLabDepthCm(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleRecordLabTrial}
                    className={`w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-white transition-all inline-flex items-center justify-center gap-2 ${
                      recordFlash
                        ? 'bg-emerald-600 scale-[0.99]'
                        : 'bg-emerald-700 hover:bg-emerald-800'
                    }`}
                  >
                    <PlusCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Rekam Data Percobaan (+10 Poin)</span>
                  </button>
                </div>

                {/* Required Variables Form (No <form> tag) */}
                <div className="bg-white border border-[#E2E6DF] rounded-xl p-5 space-y-3">
                  <h3 className="text-base font-bold text-[#18221B]">
                    Identifikasi Variabel Eksperimen (Wajib Diisi)
                  </h3>
                  <div>
                    <label htmlFor="m3-var-free" className="block text-xs font-semibold text-[#36443B] mb-1">
                      Variabel Bebas (yang diubah-ubah) *
                    </label>
                    <input
                      id="m3-var-free"
                      type="text"
                      placeholder="Contoh: Volume penyiraman & persentase sekam bakar"
                      value={state.m3VarFree}
                      onChange={(e) =>
                        onUpdateState((prev) => ({ ...prev, m3VarFree: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-xs sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="m3-var-dep" className="block text-xs font-semibold text-[#36443B] mb-1">
                      Variabel Terikat (yang diamati/diukur) *
                    </label>
                    <input
                      id="m3-var-dep"
                      type="text"
                      placeholder="Contoh: Skor mutu tanaman (%) dan bobot hasil panen (g)"
                      value={state.m3VarDependent}
                      onChange={(e) =>
                        onUpdateState((prev) => ({ ...prev, m3VarDependent: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-xs sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="m3-var-ctrl" className="block text-xs font-semibold text-[#36443B] mb-1">
                      Variabel Kontrol (yang dibuat tetap) *
                    </label>
                    <input
                      id="m3-var-ctrl"
                      type="text"
                      placeholder="Contoh: Jenis tanaman obat dan suhu lingkungan"
                      value={state.m3VarControl}
                      onChange={(e) =>
                        onUpdateState((prev) => ({ ...prev, m3VarControl: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-xs sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="m3-notes" className="block text-xs font-semibold text-[#36443B] mb-1">
                      Catatan Hasil Pengamatan *
                    </label>
                    <textarea
                      id="m3-notes"
                      rows={2}
                      placeholder="Tuliskan perbedaan hasil antar percobaan yang telah kamu rekam..."
                      value={state.m3Notes}
                      onChange={(e) =>
                        onUpdateState((prev) => ({ ...prev, m3Notes: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-xs sm:text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===================== MISI 4: OLAH DATA (MATEMATIKA) ===================== */}
        {currentStep === 4 && (
          <section className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-7 space-y-6">
            <MascotGuide
              subtitle="Misi 4 · Olah Data (Matematika)"
              message="Sekarang mari kita olah data hasil percobaan Lab Mayamu menjadi grafik dan angka rata-rata. Amati percobaan mana yang menghasilkan mutu serta bobot panen paling tinggi!"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF]">
                <div className="text-xs text-[#526057]">Rata-rata Skor Mutu</div>
                <div className="font-mono text-2xl font-bold text-emerald-800 tabular-nums mt-1">
                  {avgQuality}%
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF]">
                <div className="text-xs text-[#526057]">Rata-rata Hasil Panen Simulasi</div>
                <div className="font-mono text-2xl font-bold text-sky-800 tabular-nums mt-1">
                  {avgYield} gram
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF]">
                <div className="text-xs text-[#526057]">Percobaan Terbaik</div>
                <div className="font-mono text-lg font-bold text-[#18221B] tabular-nums mt-1">
                  {bestTrial
                    ? `Uji #${bestTrial.trialNumber} (${bestTrial.qualityScore}%)`
                    : '-'}
                </div>
              </div>
            </div>

            <LabChartCanvas trials={state.m3Trials} canvasRef={chartCanvasRef} />

            <div>
              <label htmlFor="m4-interpret" className="block text-xs font-semibold text-[#18221B] mb-1.5">
                Interpretasi Pola Grafik &amp; Data Percobaan *
              </label>
              <textarea
                id="m4-interpret"
                rows={3}
                placeholder="Contoh: Dari grafik terlihat bahwa saat sekam bakar 30% dan penyiraman sekitar 300 mL/hari, skor mutu mencapai puncak tertinggi dibandingkan saat air terlalu sedikit atau berlebihan."
                value={state.m4PatternInterpretation}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    m4PatternInterpretation: e.target.value,
                  }))
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm focus:outline-2 focus:outline-emerald-700"
              />
            </div>
          </section>
        )}

        {/* ===================== MISI 5: RANCANG SOLUSI ===================== */}
        {currentStep === 5 && (
          <section className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-7 space-y-6">
            <MascotGuide
              subtitle="Misi 5 · Rancang Solusi (Teknologi & Rekayasa)"
              message="Saatnya merancang kebun TOGA SMPN 2 Panti sekaligus produk pengaplikasiannya! Pilih satu jenis tanaman obat unggulan lalu jelaskan rancangan teknis dan alasan ilmiahnya."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="m5-plant" className="block text-xs font-semibold text-[#18221B] mb-1">
                  Tanaman Obat Pilihan Utama *
                </label>
                <select
                  id="m5-plant"
                  value={state.m5TargetPlant}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, m5TargetPlant: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm"
                >
                  {MPI_CONFIG.labParameters.plants.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} ({p.application})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="m5-pred" className="block text-xs font-semibold text-[#18221B] mb-1">
                  Prediksi Hasil Panen &amp; Manfaatnya *
                </label>
                <input
                  id="m5-pred"
                  type="text"
                  placeholder="Contoh: Menghasilkan ±450g rimpang segar per polybag yang diolah menjadi wedang jahe UKS."
                  value={state.m5Prediction}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, m5Prediction: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="m5-design" className="block text-xs font-semibold text-[#18221B] mb-1">
                  Rancangan Media Tanam, Teknik Menanam, Perawatan &amp; Pengaplikasian Produk *
                </label>
                <textarea
                  id="m5-design"
                  rows={3}
                  placeholder="Jelaskan rasio tanah:kompos:sekam bakar, lapisan kerikil drainase, jarak & kedalaman tanam, cara menyiram, hingga cara mengolah hasil panennya..."
                  value={state.m5DesignPlan}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, m5DesignPlan: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="m5-reason" className="block text-xs font-semibold text-[#18221B] mb-1">
                  Alasan Ilmiah (Mengapa Rancangan Ini Efektif?) *
                </label>
                <textarea
                  id="m5-reason"
                  rows={2}
                  placeholder="Contoh: Karena sekam bakar meningkatkan porositas dan drainase sehingga akar tidak kekurangan oksigen dan senyawa gingerol terbentuk optimal."
                  value={state.m5ScientificReason}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, m5ScientificReason: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm"
                />
              </div>
            </div>
          </section>
        )}

        {/* ===================== MISI 6: SIMPULKAN & REFLEKSI ===================== */}
        {currentStep === 6 && (
          <section className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-7 space-y-6">
            <MascotGuide
              subtitle="Misi 6 · Simpulkan & Refleksi Diri"
              message="Bandingkan kembali dugaan awalmu di Misi 1 dengan bukti hasil Lab Maya! Tuliskan kesimpulan dan manfaat nyatanya untuk kehidupanmu sehari-hari."
            />

            <div className="p-4 rounded-xl bg-[#F7F8F5] border border-[#E2E6DF] space-y-1 text-xs sm:text-sm">
              <div className="font-semibold text-[#18221B]">Dugaan Awalmu di Misi 1:</div>
              <p className="text-[#4A584F] italic">
                "{state.m1Hypothesis || 'Belum diisi'}"
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="m6-conclusion" className="block text-xs font-semibold text-[#18221B] mb-1">
                  Kesimpulan terhadap Hipotesis (Apakah dugaan awalmu terbukti?) *
                </label>
                <textarea
                  id="m6-conclusion"
                  rows={3}
                  placeholder="Tuliskan kesimpulan berdasarkan data percobaanmu..."
                  value={state.m6Conclusion}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, m6Conclusion: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm"
                />
              </div>
              <div>
                <label htmlFor="m6-daily" className="block text-xs font-semibold text-[#18221B] mb-1">
                  Kaitan dengan Kehidupan Sehari-hari di Rumah / Sekolah *
                </label>
                <textarea
                  id="m6-daily"
                  rows={2}
                  placeholder="Contoh: Di rumah kami bisa menanam kunyit dan lidah buaya di pot bekas untuk pertolongan pertama."
                  value={state.m6DailyLifeLink}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, m6DailyLifeLink: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm"
                />
              </div>
              <div>
                <label htmlFor="m6-reflect" className="block text-xs font-semibold text-[#18221B] mb-1">
                  Refleksi Diri (Hal baru apa yang kamu pelajari &amp; sikap yang tumbuh?) *
                </label>
                <textarea
                  id="m6-reflect"
                  rows={2}
                  placeholder="Tuliskan perasaanmu dan hal paling menarik dari petualangan hari ini..."
                  value={state.m6Reflection}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, m6Reflection: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DBD0] bg-[#FAFBF9] text-sm"
                />
              </div>
            </div>
          </section>
        )}

        {/* ===================== MISI 7: EVALUASI AKHIR ===================== */}
        {currentStep === 7 && (
          <section className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-7 space-y-6">
            <MascotGuide
              subtitle="Misi 7 · Evaluasi Pengetahuan"
              message="Jawab 5 soal evaluasi berikut untuk menguji pemahamanmu tentang pengertian tanaman obat, jenis tanaman berkhasiat, dan proses budidaya hingga pengaplikasiannya!"
            />

            <div className="space-y-4">
              {MPI_CONFIG.evaluationQuestions.map((q, idx) => {
                const chosen = state.m7Answers[q.id];
                const isRight = chosen === q.correctId;
                const hLevel = hintLevelM7[q.id] || 0;
                return (
                  <div
                    key={q.id}
                    className="p-4 sm:p-5 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm sm:text-base font-bold text-[#18221B]">
                        {idx + 1}. {q.question}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          setHintLevelM7((prev) => ({
                            ...prev,
                            [q.id]: Math.min(2, (prev[q.id] || 0) + 1),
                          }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 hover:underline shrink-0"
                      >
                        <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Petunjuk {hLevel > 0 ? `(${hLevel}/2)` : ''}</span>
                      </button>
                    </div>

                    {hLevel >= 1 && (
                      <div className="p-2.5 rounded-lg bg-sky-50 border border-sky-200 text-xs text-sky-900">
                        <strong>Petunjuk 1:</strong> {q.hint1}
                        {hLevel >= 2 && (
                          <div className="mt-1">
                            <strong>Petunjuk 2:</strong> {q.hint2}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="space-y-2">
                      {q.options.map((opt) => {
                        const selected = chosen === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              onUpdateState((prev) => ({
                                ...prev,
                                m7Submitted: false,
                                m7Answers: { ...prev.m7Answers, [q.id]: opt.id },
                              }))
                            }
                            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border transition-colors ${
                              selected
                                ? 'bg-emerald-700 text-white border-emerald-700 font-medium'
                                : 'bg-white text-[#36443B] border-[#DCE2D8] hover:border-emerald-600'
                            }`}
                          >
                            <span className="font-mono uppercase mr-2">{opt.id}.</span>
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>

                    {state.m7Submitted && (
                      <div
                        className={`p-3 rounded-lg text-xs leading-relaxed flex items-start gap-2 ${
                          isRight
                            ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                            : 'bg-amber-50 border border-amber-200 text-amber-900'
                        }`}
                      >
                        {isRight ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                        )}
                        <div>
                          <strong>{isRight ? 'Jawaban Tepat! ' : 'Pembahasan: '}</strong>
                          {q.explanation}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={handleSubmitEvaluation}
                className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors"
              >
                Periksa Jawaban Evaluasi
              </button>

              {state.m7Submitted && (
                <div className="px-4 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-sm font-bold text-emerald-900 font-mono tabular-nums">
                  Skor Evaluasi: {state.m7Score} / 100
                </div>
              )}
            </div>
          </section>
        )}

        {/* ===================== MISI 8: REKAP, LENCANA & UNDUH PDF ===================== */}
        {currentStep === 8 && (
          <section className="bg-white border border-[#E2E6DF] rounded-xl p-5 sm:p-7 space-y-6">
            <MascotGuide
              subtitle="Misi 8 · Rekap Akhir, Lencana & Ekspor PDF"
              mood="celebrate"
              message={`Selamat ${state.studentName || 'Penjaga Alam'}! Kamu telah menuntaskan seluruh rangkaian petualangan inkuiri Budidaya Tanaman Obat di ${MPI_CONFIG.schoolName}. Unduh hasil pekerjaanmu sebagai LKPD PDF di bawah ini.`}
            />

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF]">
                <div className="text-xs text-[#526057]">Nama / Kelas</div>
                <div className="text-sm font-bold text-[#18221B] mt-1 truncate">
                  {state.studentName || '-'} ({state.studentClass || '-'})
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF]">
                <div className="text-xs text-[#526057]">Skor Evaluasi</div>
                <div className="font-mono text-xl font-bold text-emerald-800 tabular-nums mt-1">
                  {state.m7Score} / 100
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF]">
                <div className="text-xs text-[#526057]">Total Poin &amp; Level</div>
                <div className="text-sm font-bold text-[#18221B] mt-1">
                  <span className="font-mono tabular-nums">{state.points}</span> Poin · {levelLabel}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF]">
                <div className="text-xs text-[#526057]">Percobaan Lab Maya</div>
                <div className="font-mono text-xl font-bold text-sky-800 tabular-nums mt-1">
                  {state.m3Trials.length} Data
                </div>
              </div>
            </div>

            {/* Earned Badges */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#18221B]">
                <Award className="w-4 h-4 text-amber-600" aria-hidden="true" />
                <span>Lencana Penjaga Alam yang Diraih ({earnedBadges.length + 1}/9)</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[...earnedBadges, 'Penjaga Alam Utama'].map((b, idx) => (
                  <span
                    key={`${b}-${idx}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900"
                  >
                    <Sprout className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>{b}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Canvas Chart (kept mounted & visible for PDF capture) */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#18221B]">
                <FileText className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>Pratinjau Grafik &amp; Jawaban yang Akan Dicetak ke PDF</span>
              </div>
              <LabChartCanvas trials={state.m3Trials} canvasRef={chartCanvasRef} />
            </div>

            <div className="p-4 rounded-xl bg-[#FAFBF9] border border-[#E2E6DF] space-y-2 text-xs sm:text-sm text-[#36443B]">
              <div>
                <strong>Pertanyaan (Misi 1):</strong> {state.m1Question || '-'}
              </div>
              <div>
                <strong>Hipotesis (Misi 1):</strong> {state.m1Hypothesis || '-'}
              </div>
              <div>
                <strong>Interpretasi Grafik (Misi 4):</strong> {state.m4PatternInterpretation || '-'}
              </div>
              <div>
                <strong>Rancangan Solusi (Misi 5):</strong> {state.m5TargetPlant} — {state.m5DesignPlan || '-'}
              </div>
              <div>
                <strong>Kesimpulan &amp; Refleksi (Misi 6):</strong> {state.m6Conclusion || '-'}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => {
                  onUpdateState((prev) => ({
                    ...prev,
                    completedSteps: prev.completedSteps.includes(8)
                      ? prev.completedSteps
                      : [...prev.completedSteps, 8],
                  }));
                  exportInquiryPdf({
                    state,
                    chartCanvas: chartCanvasRef.current,
                    levelLabel,
                    earnedBadges: [...earnedBadges, 'Penjaga Alam Utama'],
                  });
                  playFeedbackTone('success', isMuted);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm sm:text-base font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors"
              >
                <Download className="w-5 h-5" aria-hidden="true" />
                <span>
                  Unduh LKPD PDF (LKPD_Budidaya_Tanaman_Obat_{(state.studentName || 'Siswa').replace(/\s+/g, '_')}.pdf)
                </span>
              </button>
            </div>
          </section>
        )}

        {/* Friendly Validation Error */}
        {validationError && (
          <div
            role="alert"
            className="p-4 rounded-xl bg-amber-50 border border-amber-300 flex items-center gap-2.5 text-sm font-medium text-amber-950"
          >
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Bottom Navigation Controls */}
        <footer className="pt-4 border-t border-[#E2E6DF] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#18221B] bg-white border border-[#D4DBD0] rounded-lg hover:bg-[#EEF2EC] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-emerald-800" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </button>

            {currentStep > 0 && (
              <button
                type="button"
                onClick={() => goToStep((currentStep - 1) as MissionStep)}
                className="px-4 py-2 text-sm font-medium text-[#36443B] bg-[#F2F5F0] rounded-lg hover:bg-[#E2E8DF] transition-colors"
              >
                Misi Sebelumnya
              </button>
            )}
          </div>

          {currentStep < 8 && (
            <button
              type="button"
              onClick={handleNextMission}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#18221B] rounded-lg hover:bg-[#2A382F] transition-colors"
            >
              <span>Simpan &amp; Lanjut ke Misi {currentStep + 1}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </footer>
      </main>
    </div>
  );
};
