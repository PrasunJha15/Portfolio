import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, ArrowUpRight, Copy, Check, Flame, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function StickyProfileCard() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <motion.aside
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <div className="relative overflow-hidden rounded-3xl bg-white text-[#151312] border border-black/10 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.06)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] p-5 xl:p-6 lg:h-[clamp(540px,calc(100dvh-6.75rem),860px)] lg:flex lg:flex-col lg:justify-between">
        {/* Decorative top dashed orange arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 120"
          className="pointer-events-none absolute -top-4 -left-4 w-40 h-20 text-[#f46c38] z-10"
          fill="none"
        >
          <path
            d="M 8 8 C 36 86, 118 96, 188 12"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray="7 7"
            strokeLinecap="round"
          />
        </svg>

        {/* Portrait Photo Frame (scales flexibly with viewport height on desktop) */}
        <div className="relative w-full h-60 sm:h-72 lg:h-auto lg:flex-1 lg:min-h-[210px] lg:max-h-[420px] rounded-2xl overflow-hidden bg-[#191716]">
          <img
            src="/prasun.jpg"
            alt={PROFILE.name}
            width={1024}
            height={576}
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-[48%_25%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-3 flex items-center justify-between text-[10px] font-mono text-white/90">
            <span>SIH &apos;26 TEAM LEAD</span>
            <span>CSE &apos;28 · 5TH SEM</span>
          </div>
        </div>

        {/* Name + Spark Badge + Dashed Arc Divider */}
        <div className="relative mt-4 text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#151312]">
            {PROFILE.name}
          </h2>
          <p className="mt-0.5 text-xs font-medium text-neutral-500">
            {PROFILE.shortTitle}
          </p>

          <div className="relative my-3 lg:my-2 flex items-center justify-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 260 44"
              className="w-full h-9 text-[#f46c38]"
              fill="none"
            >
              <path
                d="M -10 38 Q 92 36, 130 16"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f46c38] text-white shadow-md">
              <Flame className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* Bio + Location */}
        <div className="text-center">
          <p className="text-[13px] leading-relaxed text-neutral-600 px-1">
            {PROFILE.cardBio}
          </p>

          <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-neutral-500">
            <MapPin className="w-3.5 h-3.5 text-[#f46c38]" />
            <span>{PROFILE.location}</span>
          </div>
        </div>

        {/* Action Icon Row */}
        <div className="mt-4 pt-3.5 border-t border-black/8 flex items-center justify-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              title="Email Prasun"
              aria-label="Email Prasun"
              className="w-11 h-11 rounded-full border border-black/12 flex items-center justify-center text-[#151312] hover:bg-[#f46c38] hover:text-white hover:border-[#f46c38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f46c38]"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.phoneHref}
              title={`Call ${PROFILE.phone}`}
              aria-label="Call Prasun"
              className="w-11 h-11 rounded-full border border-black/12 flex items-center justify-center text-[#151312] hover:bg-[#f46c38] hover:text-white hover:border-[#f46c38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f46c38]"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              title="Copy email address"
              aria-label="Copy email address"
              className="w-11 h-11 rounded-full border border-black/12 flex items-center justify-center text-[#151312] hover:bg-[#151312] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f46c38]"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
            <a
              href="#contact"
              title="Hire / Contact"
              className="inline-flex items-center gap-1.5 px-4 h-11 rounded-full bg-[#151312] text-white text-xs font-semibold hover:bg-[#f46c38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f46c38]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
        </div>
      </div>
    </motion.aside>
  );
}
