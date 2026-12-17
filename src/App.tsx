import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import type { ProjectItem } from './data/portfolio';
import { MainEdition } from './editions/MainEdition';
import { CaseStudyModal } from './components/CaseStudyModal';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <MotionConfig reducedMotion="user">
      <MainEdition
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
        onSelectProject={setActiveProject}
      />

      <CaseStudyModal
        project={activeProject}
        onSelectProject={setActiveProject}
        onClose={() => setActiveProject(null)}
      />
    </MotionConfig>
  );
}

export default App;
