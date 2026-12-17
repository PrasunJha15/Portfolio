import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Layers, ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
}

export function CaseStudyModal({
  project,
  onSelectProject,
  onClose,
}: CaseStudyModalProps) {
  const currentIndex = project
    ? PROJECTS.findIndex((item) => item.id === project.id)
    : -1;
  const prevProject =
    currentIndex > 0 ? PROJECTS[currentIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    currentIndex >= 0 && currentIndex < PROJECTS.length - 1
      ? PROJECTS[currentIndex + 1]
      : PROJECTS[0];

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onSelectProject(prevProject);
      if (e.key === 'ArrowRight') onSelectProject(nextProject);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onSelectProject, prevProject, nextProject]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#fcfcfc] dark:bg-[#1b1918] text-[#0e0e0e] dark:text-white border border-black/10 dark:border-white/12 shadow-2xl p-6 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-black/10 dark:border-white/10">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#f46c38] text-white font-semibold">
                    {project.number}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full border border-black/15 dark:border-white/15">
                    {project.category}
                  </span>
                  <span className="text-neutral-500">{project.year}</span>
                  <span className="text-neutral-500">· {project.status}</span>
                </div>
                <h3
                  id="case-study-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {project.caseStudy.role} · {project.caseStudy.team}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-black/10 dark:border-white/15 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f46c38]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Visual Preview Banner */}
            <div className="mt-6 h-40 rounded-2xl overflow-hidden border border-black/10 dark:border-white/10">
              <ProjectVisual type={project.visualType} />
            </div>

            {/* Structured Case Study Sections */}
            <div className="mt-6 space-y-6 text-sm leading-relaxed">
              <section>
                <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
                  01 · Overview
                </h4>
                <p className="text-neutral-700 dark:text-neutral-300">
                  {project.caseStudy.overview}
                </p>
              </section>

              <section>
                <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
                  02 · Problem &amp; Context
                </h4>
                <p className="text-neutral-700 dark:text-neutral-300">
                  {project.caseStudy.problem}
                </p>
              </section>

              <section>
                <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
                  03 · Engineering Process
                </h4>
                <ul className="space-y-2">
                  {project.caseStudy.process.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-neutral-700 dark:text-neutral-300"
                    >
                      <Layers className="w-4 h-4 text-[#f46c38] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
                  04 · Key Deliverables
                </h4>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {project.caseStudy.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 p-3 rounded-xl bg-neutral-100/80 dark:bg-white/5 border border-black/5 dark:border-white/8"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-xs font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="pt-4 border-t border-black/10 dark:border-white/10">
                <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-3">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-neutral-100 dark:bg-white/8 border border-black/8 dark:border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* Project Navigation Footer */}
            <div className="mt-8 pt-5 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-black/12 dark:border-white/15 text-xs font-medium hover:border-[#f46c38] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{prevProject.shortTitle}</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#0e0e0e] dark:bg-white text-white dark:text-[#151312] text-xs font-semibold hover:bg-[#f46c38] dark:hover:bg-[#f46c38] dark:hover:text-white transition-colors cursor-pointer"
              >
                <span>{nextProject.shortTitle}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
