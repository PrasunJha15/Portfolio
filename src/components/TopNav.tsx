import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Home, FolderGit2, Briefcase, Wrench, Mail, X, Check, Copy, Sun, Moon } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home', icon: Home },
  { id: 'work', label: 'Work', href: '#work', icon: FolderGit2 },
  { id: 'experience', label: 'Experience', href: '#experience', icon: Briefcase },
  { id: 'stack', label: 'Stack', href: '#stack', icon: Wrench },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
];

interface TopNavProps {
  isDark: boolean;
  onToggleDark: () => void;
}

export function TopNav({ isDark, onToggleDark }: TopNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollTopClean = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#fcfcfc]/85 dark:bg-[#151312]/85 border-b border-black/8 dark:border-white/8 transition-colors duration-300">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Scroll-progress square + wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTopClean();
            }}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f46c38] rounded-md"
          >
            <div className="relative w-4 h-4 border border-black/30 dark:border-white/30 overflow-hidden bg-transparent">
              <motion.div
                className="absolute inset-x-0 bottom-0 bg-[#0e0e0e] dark:bg-[#f46c38] origin-bottom"
                style={{ height: '100%', scaleY: smoothProgress }}
              />
            </div>
            <span className="font-semibold text-sm tracking-tight text-[#0e0e0e] dark:text-white">
              {PROFILE.firstName.toLowerCase()}
              <span className="text-neutral-400 dark:text-neutral-500">.{PROFILE.lastName.toLowerCase()}</span>
            </span>
          </a>

          {/* Center: Floating icon pill navigation */}
          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-neutral-100/90 dark:bg-[#1e1c1b] border border-black/8 dark:border-white/10 shadow-xs"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={
                    item.id === 'home'
                      ? (e) => {
                          e.preventDefault();
                          scrollTopClean();
                        }
                      : undefined
                  }
                  title={item.label}
                  aria-label={item.label}
                  className="group relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:text-[#0e0e0e] dark:hover:text-white hover:bg-white dark:hover:bg-white/10 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f46c38]"
                >
                  <Icon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Dark mode button + Menu button */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleDark}
              data-theme-toggle="true"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-black/12 dark:border-white/15 bg-white/80 dark:bg-[#1e1c1b] text-[#0e0e0e] dark:text-white hover:border-[#f46c38] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f46c38]"
            >
              {isDark ? <Sun className="w-3.5 h-3.5 text-[#c5ff41]" /> : <Moon className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-tight bg-[#0e0e0e] text-white dark:bg-white dark:text-[#151312] hover:bg-[#f46c38] dark:hover:bg-[#f46c38] dark:hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f46c38]"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end"
            onClick={() => setMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md h-full bg-[#fcfcfc] dark:bg-[#151312] text-[#0e0e0e] dark:text-white p-8 flex flex-col justify-between border-l border-black/10 dark:border-white/10"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-black/10 dark:border-white/10">
                  <span className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                    Index · Navigation
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="p-2 rounded-full border border-black/10 dark:border-white/15 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <ul className="mt-8 space-y-2">
                  {NAV_ITEMS.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          setMenuOpen(false);
                          if (item.id === 'home') {
                            e.preventDefault();
                            scrollTopClean();
                          }
                        }}
                        className="group flex items-baseline justify-between py-3 border-b border-black/8 dark:border-white/8 hover:pl-2 transition-all"
                      >
                        <span className="text-3xl font-bold tracking-tight group-hover:text-[#f46c38] transition-colors">
                          {item.label}
                        </span>
                        <span className="font-mono text-xs text-neutral-400">0{idx + 1}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-6 border-t border-black/10 dark:border-white/10">
                <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                  Direct Contact
                </p>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium hover:text-[#f46c38] transition-colors truncate"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-black/10 dark:border-white/15 hover:border-[#f46c38] cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p className="text-xs text-neutral-500">
                  {PROFILE.location} · {PROFILE.phone}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
