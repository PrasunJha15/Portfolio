import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import {
  PROFILE,
  EDUCATION,
  PROJECTS,
  EXPERIENCES,
  CERTIFICATIONS,
} from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TECHNICAL_SKILLS_ROWS = [
  { label: 'Languages', value: 'Java, Python, JavaScript, TypeScript, HTML5, CSS3' },
  { label: 'Web & Frameworks', value: 'React, Node.js, Express.js, REST APIs, Vite, MERN Stack' },
  { label: 'Databases & Cloud', value: 'MongoDB, Supabase (PostgreSQL), Vercel' },
  { label: 'Tools', value: 'Git, GitHub, MATLAB, IBM SPSS, VS Code' },
  {
    label: 'Core CS',
    value:
      'Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, DBMS, Computer Networks, Software Engineering',
  },
];

/** Modal rendering an interactive crisp preview of the portfolio owner's resume with PDF open/download controls. */
export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl h-[88vh] flex flex-col overflow-hidden rounded-3xl bg-[#fcfcfc] dark:bg-[#1b1918] text-[#0e0e0e] dark:text-white border border-black/10 dark:border-white/12 shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-black/10 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f46c38]/15 text-[#f46c38]">
                  <FileText className="w-4 h-4" />
                </span>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-sm sm:text-base font-bold tracking-tight"
                  >
                    {PROFILE.name} — Resume
                  </h3>
                  <p className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                    {PROFILE.resumeFileName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-black/15 dark:border-white/15 text-xs font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f46c38] hover:bg-[#e15a26] text-white text-xs font-semibold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="w-9 h-9 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-neutral-200/80 dark:bg-[#11100f] p-4 sm:p-8">
              <article className="mx-auto max-w-[780px] rounded-xl bg-white text-[#111111] shadow-[0_18px_45px_rgba(0,0,0,0.14)] px-6 sm:px-10 py-8 sm:py-10 text-[13px] leading-relaxed">
                <header className="text-center pb-3">
                  <h4 className="font-display text-2xl font-extrabold tracking-tight uppercase text-[#111111]">
                    {PROFILE.name}
                  </h4>
                  <p className="mt-1 text-xs text-neutral-700">
                    {PROFILE.location} &nbsp;|&nbsp; {PROFILE.phone} &nbsp;|&nbsp;{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="underline decoration-neutral-400 hover:text-[#f46c38]"
                    >
                      {PROFILE.email}
                    </a>
                  </p>
                </header>

                <section className="mt-3">
                  <h5 className="text-[11px] font-bold tracking-wider uppercase border-b border-black/80 pb-0.5 mb-2">
                    Professional Summary
                  </h5>
                  <p className="text-neutral-800 text-[12.5px] leading-relaxed">
                    {PROFILE.summary}
                  </p>
                </section>

                <section className="mt-4">
                  <h5 className="text-[11px] font-bold tracking-wider uppercase border-b border-black/80 pb-0.5 mb-2">
                    Education
                  </h5>
                  <div className="space-y-1.5 text-[12.5px]">
                    {EDUCATION.map((item) => (
                      <div key={item.institution} className="flex flex-wrap justify-between gap-2">
                        <div>
                          <span className="font-semibold">{item.institution}</span>
                          <span className="text-neutral-700"> — {item.degree}</span>
                          {item.detail && (
                            <div className="text-xs text-neutral-600">{item.detail}</div>
                          )}
                        </div>
                        <span className="text-xs font-medium text-neutral-700 shrink-0">
                          {item.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mt-4">
                  <h5 className="text-[11px] font-bold tracking-wider uppercase border-b border-black/80 pb-0.5 mb-2">
                    Technical Skills
                  </h5>
                  <div className="space-y-0.5 text-[12.5px]">
                    {TECHNICAL_SKILLS_ROWS.map((row) => (
                      <p key={row.label}>
                        <span className="font-semibold">{row.label}:</span>{' '}
                        <span className="text-neutral-800">{row.value}</span>
                      </p>
                    ))}
                  </div>
                </section>

                <section className="mt-4">
                  <h5 className="text-[11px] font-bold tracking-wider uppercase border-b border-black/80 pb-0.5 mb-2">
                    Projects
                  </h5>
                  <div className="space-y-2.5 text-[12.5px]">
                    {PROJECTS.filter((p) => p.id !== 'bhusetu-sih').map((proj) => (
                      <div key={proj.id}>
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="font-semibold">
                            {proj.title}{' '}
                            <span className="font-normal text-neutral-600">
                              ({proj.category})
                            </span>
                          </p>
                          <span className="text-xs text-neutral-700 shrink-0">{proj.year}</span>
                        </div>
                        <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-neutral-800">
                          {proj.caseStudy.process.slice(0, 2).map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mt-4">
                  <h5 className="text-[11px] font-bold tracking-wider uppercase border-b border-black/80 pb-0.5 mb-2">
                    Experience &amp; Leadership
                  </h5>
                  <div className="space-y-2 text-[12.5px]">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.number}>
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="font-semibold">
                            {exp.role} —{' '}
                            <span className="font-normal text-neutral-700">
                              {exp.organization}
                            </span>
                          </p>
                          <span className="text-xs text-neutral-700 shrink-0">{exp.period}</span>
                        </div>
                        <ul className="list-disc pl-5 mt-0.5 text-neutral-800">
                          <li>{exp.summary}</li>
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mt-4">
                  <h5 className="text-[11px] font-bold tracking-wider uppercase border-b border-black/80 pb-0.5 mb-2">
                    Certifications
                  </h5>
                  <ul className="list-disc pl-5 space-y-0.5 text-[12.5px] text-neutral-800">
                    {CERTIFICATIONS.map((cert) => (
                      <li key={cert.title}>
                        {cert.title} — {cert.issuer}, {cert.date}
                      </li>
                    ))}
                  </ul>
                </section>
              </article>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
