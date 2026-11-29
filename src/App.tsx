/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Beranda } from './components/Beranda';
import { ModuleLayout } from './components/ModuleLayout';
import { Module1Mengenal } from './components/modules/Module1Mengenal';
import { Module2MediaTanam } from './components/modules/Module2MediaTanam';
import { Module3Menanam } from './components/modules/Module3Menanam';
import { Module4Merawat } from './components/modules/Module4Merawat';
import { Module5Memanen } from './components/modules/Module5Memanen';
import { ModuleId } from './types/mpi';

const STORAGE_KEY = 'mpi_stem_budidaya_toga_completed_v1';

export default function App() {
  const [activeView, setActiveView] = useState<'beranda' | ModuleId>('beranda');
  const [completedIds, setCompletedIds] = useState<ModuleId[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed.filter((id): id is ModuleId => [1, 2, 3, 4, 5].includes(id));
      }
      return [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  const handleSelectModule = (id: ModuleId) => {
    setActiveView(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackHome = () => {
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
  };

  if (activeView === 'beranda') {
    return (
      <Beranda
        completedIds={completedIds}
        onSelectModule={handleSelectModule}
        onResetProgress={handleResetProgress}
      />
    );
  }

  return (
    <ModuleLayout
      moduleId={activeView}
      completedIds={completedIds}
      onBackHome={handleBackHome}
      onSelectModule={handleSelectModule}
      onToggleComplete={handleToggleComplete}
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
  );
}
