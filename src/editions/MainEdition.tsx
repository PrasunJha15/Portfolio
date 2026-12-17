import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Layers,
  Compass,
  Award,
  GraduationCap,
  Send,
  CheckCircle2,
  ArrowUp,
  Eye,
  Download,
} from 'lucide-react';
import {
  PROFILE,
  STATS,
  BENTO_PILLARS,
  PROJECTS,
  EXPERIENCES,
  EDUCATION,
  SKILLS,
  CERTIFICATIONS,
  type ProjectItem,
  type SkillItem,
} from '../data/portfolio';
import { TopNav } from '../components/TopNav';
import { StickyProfileCard } from '../components/StickyProfileCard';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectVisual } from '../components/ProjectVisual';
import { ResumeModal } from '../components/ResumeModal';

interface MainEditionProps {
  isDark: boolean;
  onToggleDark: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

type SkillFilter = 'All' | SkillItem['category'];
const SKILL_FILTERS: SkillFilter[] = [
  'All',
  'Languages',
  'Web & Frameworks',
  'Databases & Cloud',
  'Tools & Core CS',
];

export function MainEdition({
  isDark,
  onToggleDark,
  onSelectProject,
}: MainEditionProps) {
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('All');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    opportunity: 'Software / Full-Stack Internship',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const filteredSkills =
    skillFilter === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === skillFilter);

  const handleInquirySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio] ${formState.opportunity} — ${formState.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\nOpportunity: ${formState.opportunity}\n\n${formState.message}`
    );
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_self');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] dark:bg-[#151312] text-[#0e0e0e] dark:text-white transition-colors duration-300 pb-16">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#f46c38] focus:text-white focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>
      <TopNav isDark={isDark} onToggleDark={onToggleDark} />

      <main
        id="home"
        className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-5 sm:pt-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left Sticky Profile Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-20">
            <StickyProfileCard />
          </div>

          {/* Right Scrolling Content Column */}
          <div className="lg:col-span-8 space-y-20 sm:space-y-28">
            {/* 1. HERO */}
            <section aria-label="Introduction" className="pt-2">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-7 border-b border-black/10 dark:border-white/10 text-xs">
                <span className="font-medium text-neutral-700 dark:text-neutral-300">
                  {PROFILE.location}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                  Portfolio · &apos;26
                </span>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.88] text-5xl sm:text-7xl xl:text-[82px]">
                  <span className="block text-[#0e0e0e] dark:text-white">
                    {PROFILE.roleLineTop}
                  </span>
                  <span className="block text-neutral-300 dark:text-[#353332]">
                    {PROFILE.roleLineBottom}
                  </span>
                </h1>

                <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {PROFILE.summary}
                </p>
              </motion.div>

              {/* KPI Metrics */}
              <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-6 py-5 border-y border-black/10 dark:border-white/10">
                {STATS.map((stat) => (
                  <div key={stat.labelTop}>
                    <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-tighter text-[#0e0e0e] dark:text-white">
                      {stat.value}
                    </div>
                    <div className="mt-1.5 font-mono text-[10px] leading-tight uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                      <div>{stat.labelTop}</div>
                      <div>{stat.labelBottom}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 2-Up Vivid Bento Feature Cards */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {BENTO_PILLARS.map((card) => {
                  const isOrange = card.theme === 'orange';
                  return (
                    <a
                      key={card.title}
                      href={card.targetSection}
                      className={`group relative overflow-hidden rounded-2xl p-5 min-h-[172px] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                        isOrange ? 'bg-[#f46c38] text-white' : 'bg-[#c5ff41] text-[#151312]'
                      }`}
                    >
                      {isOrange ? (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 300 180"
                          className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
                          fill="none"
                        >
                          <path
                            d="M -20 30 C 80 10, 140 120, 320 90 M -20 110 C 90 60, 170 170, 320 140"
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                        </svg>
                      ) : (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 300 180"
                          className="pointer-events-none absolute inset-0 w-full h-full opacity-15"
                          fill="none"
                        >
                          <polyline
                            points="0,150 65,45 120,125 190,25 255,135 310,60"
                            stroke="currentColor"
                            strokeWidth="2.5"
                          />
                        </svg>
                      )}

                      <div className="relative z-10 flex items-center justify-between">
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                            isOrange
                              ? 'bg-white/20 text-white'
                              : 'bg-[#151312]/10 text-[#151312]'
                          }`}
                        >
                          {isOrange ? (
                            <Layers className="w-4 h-4" />
                          ) : (
                            <Compass className="w-4 h-4" />
                          )}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                            isOrange ? 'border-white/40' : 'border-[#151312]/30'
                          }`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>

                      <div className="relative z-10 mt-6">
                        <h3 className="font-display font-extrabold text-lg sm:text-xl tracking-tight leading-snug">
                          {card.title}
                        </h3>
                        <p
                          className={`mt-1.5 text-xs leading-relaxed ${
                            isOrange ? 'text-white/90' : 'text-[#151312]/80'
                          }`}
                        >
                          {card.description}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </section>

            {/* 2. RECENT PROJECTS */}
            <section id="work" className="scroll-mt-24">
              <SectionHeading
                eyebrow="Selected Work · 2026"
                topWord="RECENT"
                bottomWord="PROJECTS"
              />

              <div className="space-y-4">
                {PROJECTS.map((project, index) => (
                  <motion.button
                    key={project.id}
                    type="button"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: index * 0.04 }}
                    onClick={() => onSelectProject(project)}
                    className="w-full text-left group rounded-2xl p-4 sm:p-5 bg-white dark:bg-[#1e1c1b] border border-black/8 dark:border-white/8 hover:border-[#f46c38] dark:hover:border-[#f46c38] transition-all flex flex-col sm:flex-row items-stretch sm:items-center gap-5 cursor-pointer"
                  >
                    <div className="w-full sm:w-36 h-28 sm:h-24 rounded-xl overflow-hidden shrink-0 border border-black/10 dark:border-white/10">
                      <ProjectVisual type={project.visualType} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="font-mono text-[11px] text-[#f46c38] font-semibold">
                          {project.number}
                        </span>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-white/8 text-neutral-600 dark:text-neutral-300">
                          {project.category}
                        </span>
                        <span className="text-[11px] font-mono text-neutral-400 dark:text-neutral-500">
                          {project.year}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0e0e0e] dark:text-white group-hover:text-[#f46c38] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">
                        {project.summary}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-neutral-100/80 dark:bg-white/6 text-neutral-600 dark:text-neutral-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-black/10 dark:border-white/12 text-[#f46c38] group-hover:bg-[#f46c38] group-hover:text-white transition-colors shrink-0">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </section>

            {/* 3. EXPERIENCE & EDUCATION */}
            <section id="experience" className="scroll-mt-24 space-y-14">
              <div>
                <SectionHeading
                  eyebrow="Experience & Leadership"
                  topWord="EXPERIENCE &"
                  bottomWord="LEADERSHIP"
                />

                <div className="space-y-4">
                  {EXPERIENCES.map((exp) => (
                    <div
                      key={exp.number}
                      className="rounded-2xl p-6 bg-white dark:bg-[#1e1c1b] border border-black/8 dark:border-white/8 hover:border-black/20 dark:hover:border-white/20 transition-colors"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 font-mono text-xs text-[#f46c38] mb-1">
                            <span>{exp.number}</span>
                            <span>·</span>
                            <span className="uppercase tracking-wider">{exp.type}</span>
                          </div>
                          <h3 className="font-display text-xl font-bold text-[#0e0e0e] dark:text-white">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-medium text-neutral-600 dark:text-neutral-300">
                            {exp.organization}
                          </p>
                        </div>
                        <span className="font-mono text-xs px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/8 text-neutral-600 dark:text-neutral-300">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {exp.summary}
                      </p>
                      <ul className="mt-3 space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#f46c38] shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <GraduationCap className="w-5 h-5 text-[#f46c38]" />
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#0e0e0e] dark:text-white">
                    Education
                  </h3>
                </div>

                <div className="divide-y divide-black/8 dark:divide-white/8 rounded-2xl border border-black/8 dark:border-white/8 bg-white dark:bg-[#1e1c1b]">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.institution}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <h4 className="font-semibold text-sm sm:text-base text-[#0e0e0e] dark:text-white">
                          {edu.institution}
                        </h4>
                        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
                          {edu.degree}
                        </p>
                        <p className="text-xs text-neutral-500 mt-1">{edu.detail}</p>
                      </div>
                      <span className="font-mono text-xs text-neutral-500 shrink-0">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. TECHNICAL TOOLKIT & CERTIFICATIONS */}
            <section id="stack" className="scroll-mt-24 space-y-14">
              <div>
                <SectionHeading
                  eyebrow="Skills & Architecture"
                  topWord="TECHNICAL"
                  bottomWord="TOOLKIT"
                />

                <div className="flex flex-wrap gap-2 mb-6">
                  {SKILL_FILTERS.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSkillFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        skillFilter === cat
                          ? 'bg-[#f46c38] text-white'
                          : 'bg-neutral-100 dark:bg-[#1e1c1b] text-neutral-600 dark:text-neutral-300 border border-black/8 dark:border-white/10 hover:border-[#f46c38]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {filteredSkills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-4 p-3.5 rounded-2xl bg-white dark:bg-[#1e1c1b] border border-black/8 dark:border-white/8 hover:border-[#f46c38]/60 transition-colors"
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center font-mono font-bold text-sm shrink-0 shadow-xs"
                        style={{ backgroundColor: skill.accentBg, color: skill.accentText }}
                      >
                        {skill.shortMark}
                      </div>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-base text-[#0e0e0e] dark:text-white truncate">
                          {skill.name}
                        </div>
                        <div className="text-xs text-neutral-500 dark:text-neutral-400">
                          {skill.subtitle}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <Award className="w-5 h-5 text-[#f46c38]" />
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#0e0e0e] dark:text-white">
                    Verified Certifications ({CERTIFICATIONS.length})
                  </h3>
                </div>

                <div className="divide-y divide-black/8 dark:divide-white/8 rounded-2xl border border-black/8 dark:border-white/8 bg-white dark:bg-[#1e1c1b]">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                    >
                      <div>
                        <div className="text-sm font-medium text-[#0e0e0e] dark:text-white">
                          {cert.title}
                        </div>
                        <div className="text-xs text-neutral-500 dark:text-neutral-400">
                          {cert.issuer}
                          {cert.detail ? ` · ${cert.detail}` : ''}
                        </div>
                      </div>
                      <span className="font-mono text-xs text-neutral-500 shrink-0">
                        {cert.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. CONTACT */}
            <section id="contact" className="scroll-mt-24 pt-4">
              <SectionHeading
                eyebrow="Get In Touch"
                topWord="LET'S WORK"
                bottomWord="TOGETHER"
              />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <form
                  onSubmit={handleInquirySubmit}
                  className="md:col-span-7 space-y-4 rounded-3xl p-6 bg-white dark:bg-[#1e1c1b] border border-black/8 dark:border-white/10"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="main-name"
                        className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="main-name"
                        type="text"
                        required
                        placeholder="Your Name"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="w-full rounded-xl px-3.5 py-2.5 text-sm bg-neutral-100 dark:bg-[#2a2726] border border-transparent focus:border-[#f46c38] focus:outline-none text-[#0e0e0e] dark:text-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="main-email"
                        className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="main-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, email: e.target.value }))
                        }
                        className="w-full rounded-xl px-3.5 py-2.5 text-sm bg-neutral-100 dark:bg-[#2a2726] border border-transparent focus:border-[#f46c38] focus:outline-none text-[#0e0e0e] dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="main-opportunity"
                      className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1.5"
                    >
                      Opportunity
                    </label>
                    <select
                      id="main-opportunity"
                      value={formState.opportunity}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, opportunity: e.target.value }))
                      }
                      className="w-full rounded-xl px-3.5 py-2.5 text-sm bg-neutral-100 dark:bg-[#2a2726] border border-transparent focus:border-[#f46c38] focus:outline-none text-[#0e0e0e] dark:text-white"
                    >
                      <option>Software / Full-Stack Internship</option>
                      <option>Freelance Web Development</option>
                      <option>Hackathon / Team Collaboration</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="main-message"
                      className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="main-message"
                      rows={4}
                      required
                      placeholder="Tell me about the role, project, or timeline..."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, message: e.target.value }))
                      }
                      className="w-full rounded-xl px-3.5 py-2.5 text-sm bg-neutral-100 dark:bg-[#2a2726] border border-transparent focus:border-[#f46c38] focus:outline-none text-[#0e0e0e] dark:text-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#f46c38] hover:bg-[#e15a26] text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry</span>
                  </button>

                  {submitted && (
                    <p className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 pt-1">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        Email draft opened for {PROFILE.email}. You can also reach out directly.
                      </span>
                    </p>
                  )}
                </form>

                <div className="md:col-span-5 space-y-6 py-2">
                  <div>
                    <p className="text-sm font-medium text-[#0e0e0e] dark:text-white">
                      Seeking Software Development &amp; Full-Stack Internships.
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                      Also available for select React &amp; Supabase freelance builds.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                      Write directly to:
                    </span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block text-base font-semibold text-[#0e0e0e] dark:text-white hover:text-[#f46c38] transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                    <a
                      href={PROFILE.phoneHref}
                      className="block text-sm text-neutral-600 dark:text-neutral-400 hover:text-[#f46c38] transition-colors"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>

                  {/* Resume View & Download */}
                  <div className="space-y-2 pt-1">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                      Curriculum Vitae:
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setResumeOpen(true)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0e0e0e] dark:bg-white text-white dark:text-[#151312] text-xs font-semibold hover:bg-[#f46c38] hover:text-white dark:hover:bg-[#f46c38] dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f46c38]"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Resume</span>
                      </button>
                      <a
                        href={PROFILE.resumeUrl}
                        download={PROFILE.resumeFileName}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-black/15 dark:border-white/20 text-[#0e0e0e] dark:text-white text-xs font-semibold hover:border-[#f46c38] hover:text-[#f46c38] dark:hover:border-[#f46c38] dark:hover:text-[#f46c38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f46c38]"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download PDF</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      title="Email"
                      className="w-12 h-12 rounded-full border border-black/20 dark:border-white/20 flex items-center justify-center font-mono text-xs font-medium hover:bg-[#0e0e0e] hover:text-white dark:hover:bg-white dark:hover:text-[#151312] transition-colors"
                    >
                      Em
                    </a>
                    <a
                      href={PROFILE.phoneHref}
                      title="Phone"
                      className="w-12 h-12 rounded-full border border-black/20 dark:border-white/20 flex items-center justify-center font-mono text-xs font-medium hover:bg-[#0e0e0e] hover:text-white dark:hover:bg-white dark:hover:text-[#151312] transition-colors"
                    >
                      Ph
                    </a>
                    <a
                      href="#work"
                      title="Selected Work"
                      className="w-12 h-12 rounded-full border border-black/20 dark:border-white/20 flex items-center justify-center font-mono text-xs font-medium hover:bg-[#0e0e0e] hover:text-white dark:hover:bg-white dark:hover:text-[#151312] transition-colors"
                    >
                      Wk
                    </a>
                    <a
                      href="#home"
                      title="Back to top"
                      aria-label="Back to top"
                      className="w-12 h-12 rounded-full border border-black/20 dark:border-white/20 flex items-center justify-center hover:bg-[#f46c38] hover:text-white hover:border-[#f46c38] transition-colors"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-12 border-t border-black/10 dark:border-white/10">
          <div className="pt-2 pb-4">
            <div className="font-display font-extrabold tracking-[-0.055em] leading-[1.02] text-[14vw] sm:text-[12vw] lg:text-[132px] text-center text-[#0e0e0e] dark:text-white select-none">
              {PROFILE.wordmark}
            </div>
          </div>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
            <span>&apos;26 © {PROFILE.name}</span>
            <span>{PROFILE.location} · B.E. CSE (5th Sem)</span>
          </div>
        </footer>
      </main>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
