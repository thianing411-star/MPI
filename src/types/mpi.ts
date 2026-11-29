export type ModuleId = 1 | 2 | 3 | 4 | 5;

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
