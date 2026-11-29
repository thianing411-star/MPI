/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Adventure3DView } from './components/Adventure3DView';
import { Beranda } from './components/Beranda';
import { InquiryAdventure } from './components/InquiryAdventure';
import { LearningObjectiveModal } from './components/LearningObjectiveModal';
import { ModuleLayout } from './components/ModuleLayout';
import { Module1Mengenal } from './components/modules/Module1Mengenal';
import { Module2MediaTanam } from './components/modules/Module2MediaTanam';
import { Module3Menanam } from './components/modules/Module3Menanam';
import { Module4Merawat } from './components/modules/Module4Merawat';
import { Module5Memanen } from './components/modules/Module5Memanen';
import { MPI_CONFIG } from './config/mpiConfig';
import { PROBLEM_MODULES } from './data/budidayaData';
import { InquiryState, ModuleId } from './types/mpi';

const STORAGE_KEY = 'mpi_stem_budidaya_toga_completed_v1';
const INTRO_SEEN_STORAGE_KEY = 'mpi_stem_budidaya_toga_intro_seen_v1';
const INQUIRY_STORAGE_KEY = 'mpi_stem_budidaya_toga_inquiry_v2';
const ADVENTURE_3D_STORAGE_KEY = 'mpi_stem_budidaya_toga_3d_done_v1';

function createInitialInquiryState(): InquiryState {
  return {
    currentStep: 0,
    completedSteps: [],
    points: 0,
    studentName: '',
    studentClass: '',
    studentAbsent: '',
    sessionDate: new Date().toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    m1Question: '',
    m1Hypothesis: '',
    m2MatchingAnswers: {},
    m2Checked: false,
    m3Trials: [],
    m3VarFree: '',
    m3VarDependent: '',
    m3VarControl: '',
    m3Notes: '',
    m4PatternInterpretation: '',
    m5TargetPlant: MPI_CONFIG.labParameters.plants[0].name,
    m5DesignPlan: '',
    m5ScientificReason: '',
    m5Prediction: '',
    m6Conclusion: '',
    m6DailyLifeLink: '',
    m6Reflection: '',
    m7Answers: {},
    m7Submitted: false,
    m7Score: 0,
  };
}

function parseStoredModuleIds(key: string): ModuleId[] {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is ModuleId => [1, 2, 3, 4, 5].includes(id));
    }
    return [];
  } catch {
    return [];
  }
}

function parseStoredInquiryState(): InquiryState {
  const base = createInitialInquiryState();
  try {
    const saved = localStorage.getItem(INQUIRY_STORAGE_KEY);
    if (!saved) return base;
    const parsed = JSON.parse(saved) as Partial<InquiryState>;
    return {
      ...base,
      ...parsed,
      sessionDate: parsed.sessionDate || base.sessionDate,
      m2MatchingAnswers: parsed.m2MatchingAnswers || {},
      m3Trials: Array.isArray(parsed.m3Trials) ? parsed.m3Trials : [],
      m7Answers: parsed.m7Answers || {},
      completedSteps: Array.isArray(parsed.completedSteps) ? parsed.completedSteps : [],
    };
  } catch {
    return base;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<'beranda' | 'inquiry' | 'adventure3d' | ModuleId>(
    'beranda'
  );
  const [completedIds, setCompletedIds] = useState<ModuleId[]>(() =>
    parseStoredModuleIds(STORAGE_KEY)
  );
  const [seenIntroIds, setSeenIntroIds] = useState<ModuleId[]>(() =>
    parseStoredModuleIds(INTRO_SEEN_STORAGE_KEY)
  );
  const [inquiryState, setInquiryState] = useState<InquiryState>(() =>
    parseStoredInquiryState()
  );
  const [adventure3dCompleted, setAdventure3dCompleted] = useState<boolean>(() => {
    try {
      return localStorage.getItem(ADVENTURE_3D_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [isObjectiveModalOpen, setIsObjectiveModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(INTRO_SEEN_STORAGE_KEY, JSON.stringify(seenIntroIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [seenIntroIds]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(inquiryState));
    } catch {
      // Ignore storage quota errors
    }
  }, [inquiryState]);

  useEffect(() => {
    try {
      localStorage.setItem(ADVENTURE_3D_STORAGE_KEY, String(adventure3dCompleted));
    } catch {
      // Ignore storage quota errors
    }
  }, [adventure3dCompleted]);

  const handleSelectModule = (id: ModuleId) => {
    setActiveView(id);
    if (!seenIntroIds.includes(id)) {
      setIsObjectiveModalOpen(true);
    } else {
      setIsObjectiveModalOpen(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInquiry = () => {
    setIsObjectiveModalOpen(false);
    setActiveView('inquiry');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAdventure3D = () => {
    setIsObjectiveModalOpen(false);
    setActiveView('adventure3d');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseObjectiveModal = () => {
    setIsObjectiveModalOpen(false);
    if (typeof activeView === 'number') {
      setSeenIntroIds((prev) =>
        prev.includes(activeView) ? prev : [...prev, activeView].sort()
      );
    }
  };

  const handleBackHome = () => {
    setIsObjectiveModalOpen(false);
    setActiveView('beranda');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkComplete = (id: ModuleId) => {
    setCompletedIds((prev) => (prev.includes(id) ? prev : [...prev, id].sort()));
  };

  const handleToggleComplete = (id: ModuleId) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id].sort()
    );
  };

  const handleResetProgress = () => {
    setCompletedIds([]);
    setSeenIntroIds([]);
    setAdventure3dCompleted(false);
    setInquiryState(createInitialInquiryState());
  };

  if (activeView === 'beranda') {
    return (
      <Beranda
        completedIds={completedIds}
        inquiryState={inquiryState}
        adventure3dCompleted={adventure3dCompleted}
        onSelectModule={handleSelectModule}
        onOpenInquiry={handleOpenInquiry}
        onOpenAdventure3D={handleOpenAdventure3D}
        onResetProgress={handleResetProgress}
      />
    );
  }

  if (activeView === 'inquiry') {
    return (
      <InquiryAdventure
        state={inquiryState}
        onUpdateState={setInquiryState}
        onResetAll={() => setInquiryState(createInitialInquiryState())}
        onBackHome={handleBackHome}
      />
    );
  }

  if (activeView === 'adventure3d') {
    return (
      <Adventure3DView
        isCompleted={adventure3dCompleted}
        onToggleComplete={() => setAdventure3dCompleted((prev) => !prev)}
        onBackHome={handleBackHome}
      />
    );
  }

  const activeModule = PROBLEM_MODULES.find((m) => m.id === activeView)!;

  return (
    <>
      <ModuleLayout
        moduleId={activeView}
        completedIds={completedIds}
        onBackHome={handleBackHome}
        onSelectModule={handleSelectModule}
        onToggleComplete={handleToggleComplete}
        onOpenObjectives={() => setIsObjectiveModalOpen(true)}
      >
        {activeView === 1 && (
          <Module1Mengenal
            isCompleted={completedIds.includes(1)}
            onMarkComplete={() => handleMarkComplete(1)}
          />
        )}
        {activeView === 2 && (
          <Module2MediaTanam
            isCompleted={completedIds.includes(2)}
            onMarkComplete={() => handleMarkComplete(2)}
          />
        )}
        {activeView === 3 && (
          <Module3Menanam
            isCompleted={completedIds.includes(3)}
            onMarkComplete={() => handleMarkComplete(3)}
          />
        )}
        {activeView === 4 && (
          <Module4Merawat
            isCompleted={completedIds.includes(4)}
            onMarkComplete={() => handleMarkComplete(4)}
          />
        )}
        {activeView === 5 && (
          <Module5Memanen
            isCompleted={completedIds.includes(5)}
            onMarkComplete={() => handleMarkComplete(5)}
          />
        )}
      </ModuleLayout>

      <LearningObjectiveModal
        module={activeModule}
        isOpen={isObjectiveModalOpen}
        onClose={handleCloseObjectiveModal}
      />
    </>
  );
}
