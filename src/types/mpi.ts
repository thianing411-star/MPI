export type ModuleId = 1 | 2 | 3 | 4 | 5;
export type MissionStep = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface StemBreakdown {
  science: string;
  technology: string;
  engineering: string;
  mathematics: string;
}

export interface ProblemModuleInfo {
  id: ModuleId;
  title: string;
  shortTitle: string;
  problemQuestion: string;
  summary: string;
  estimatedMinutes: number;
  stemFocus: string;
  learningObjectives: string[];
  stem: StemBreakdown;
}

export interface MedicinalPlant {
  id: string;
  name: string;
  latinName: string;
  usedPart: 'Rimpang' | 'Daun' | 'Batang & Daun' | 'Herba (Seluruh Bagian)';
  propagation: 'Rimpang' | 'Setek Batang' | 'Anakan / Tunas' | 'Biji';
  activeCompound: string;
  benefit: string;
  sunlightNeed: string;
  moistureNeed: string;
  harvestMonths: string;
  stemNote: string;
  imageKey: 'jahe' | 'lidah_buaya';
  accentColor: string;
}

export interface DiagnosticCase {
  id: string;
  scenario: string;
  conditionHint: string;
  correctPlantId: string;
  options: { id: string; label: string }[];
  explanation: string;
}

export interface LabTrialRecord {
  id: string;
  trialNumber: number;
  plantName: string;
  huskPct: number;
  waterMl: number;
  depthCm: number;
  porosityPct: number;
  qualityScore: number;
  estimatedYieldGram: number;
  applicationProduct: string;
}

export interface InquiryState {
  currentStep: MissionStep;
  completedSteps: MissionStep[];
  points: number;
  // Misi 0: Identitas Siswa
  studentName: string;
  studentClass: string;
  studentAbsent: string;
  sessionDate: string;
  // Misi 1: Temukan Masalah
  m1Question: string;
  m1Hypothesis: string;
  // Misi 2: Pelajari Konsep
  m2MatchingAnswers: Record<string, string>;
  m2Checked: boolean;
  // Misi 3: Lab Maya
  m3Trials: LabTrialRecord[];
  m3VarFree: string;
  m3VarDependent: string;
  m3VarControl: string;
  m3Notes: string;
  // Misi 4: Olah Data
  m4PatternInterpretation: string;
  // Misi 5: Rancang Solusi
  m5TargetPlant: string;
  m5DesignPlan: string;
  m5ScientificReason: string;
  m5Prediction: string;
  // Misi 6: Simpulkan & Refleksi
  m6Conclusion: string;
  m6DailyLifeLink: string;
  m6Reflection: string;
  // Misi 7: Evaluasi
  m7Answers: Record<string, string>;
  m7Submitted: boolean;
  m7Score: number;
}
