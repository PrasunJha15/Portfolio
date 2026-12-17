import type { ProjectItem } from '../data/portfolio';

export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  switch (type) {
    case 'psychologist':
      return (
        <div className="w-full h-full bg-[#181512] p-3 flex flex-col justify-between text-white">
          <div className="flex items-center justify-between text-[9px] font-mono text-white/60">
            <span>24-SECTION LIBRARY</span>
            <span className="text-[#f46c38]">SUPABASE</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-3/4 rounded bg-white/85" />
            <div className="grid grid-cols-3 gap-1 pt-1">
              <div className="h-5 rounded bg-[#f46c38]/25 border border-[#f46c38]/50" />
              <div className="h-5 rounded bg-white/10" />
              <div className="h-5 rounded bg-white/10" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[8px] font-mono text-emerald-400">
            <span>PAYTM READY</span>
            <span>SEO + ADMIN</span>
          </div>
        </div>
      );

    case 'perfume':
      return (
        <div className="w-full h-full bg-[#f5f2eb] p-3 flex flex-col justify-between text-[#151312]">
          <div className="flex items-center justify-between text-[9px] font-mono text-neutral-500">
            <span>ATELIER</span>
            <span>RESEND</span>
          </div>
          <div className="flex items-center justify-center my-auto">
            <div className="w-9 h-12 rounded-t-md border-2 border-[#151312] relative flex items-center justify-center bg-white">
              <div className="absolute -top-2.5 w-4 h-2 bg-[#151312]" />
              <span className="text-[7px] font-mono font-bold tracking-widest">NO.02</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[8px] font-mono text-neutral-600">
            <span>VERCEL EDGE</span>
            <span>LOW COST</span>
          </div>
        </div>
      );

    case 'expense':
      return (
        <div className="w-full h-full bg-[#0f172a] p-3 flex flex-col justify-between text-white">
          <div className="flex items-center justify-between text-[9px] font-mono text-emerald-400">
            <span>MERN LEDGER</span>
            <span>IEEE</span>
          </div>
          <div className="flex items-end gap-1.5 h-10 pt-1">
            <div className="flex-1 bg-white/15 rounded-t h-4" />
            <div className="flex-1 bg-[#c5ff41] rounded-t h-8" />
            <div className="flex-1 bg-white/25 rounded-t h-6" />
            <div className="flex-1 bg-[#f46c38] rounded-t h-9" />
            <div className="flex-1 bg-white/20 rounded-t h-5" />
          </div>
          <div className="flex items-center justify-between text-[8px] font-mono text-white/60">
            <span>MONGODB</span>
            <span>TEAM OF 3</span>
          </div>
        </div>
      );

    case 'bhusetu':
      return (
        <div className="w-full h-full bg-[#0c1b33] p-3 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="flex items-center justify-between text-[9px] font-mono text-sky-300 z-10">
            <span>BHUSETU</span>
            <span>PS 26014</span>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 50"
            className="w-full h-11 text-sky-400/70"
            fill="none"
          >
            <polygon points="10,40 35,12 65,18 90,8 85,42 20,44" stroke="currentColor" strokeWidth="1.5" fill="rgba(56,189,248,0.14)" />
            <circle cx="35" cy="12" r="2.5" fill="#c5ff41" />
            <circle cx="65" cy="18" r="2.5" fill="#f46c38" />
            <line x1="35" y1="12" x2="65" y2="18" stroke="#c5ff41" strokeDasharray="3 2" strokeWidth="1" />
          </svg>
          <div className="flex items-center justify-between text-[8px] font-mono text-white/70 z-10">
            <span>GIS DPI</span>
            <span>6 MEMBERS</span>
          </div>
        </div>
      );

    case 'matlab':
      return (
        <div className="w-full h-full bg-[#191817] p-3 flex flex-col justify-between text-white">
          <div className="flex items-center justify-between text-[9px] font-mono text-neutral-300">
            <span>MATLAB</span>
            <span className="text-[#c5ff41]">2x → 4x</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 my-auto">
            <div className="h-9 rounded bg-white/10 grid grid-cols-2 gap-0.5 p-1">
              <div className="bg-neutral-400/60" />
              <div className="bg-neutral-500/30" />
              <div className="bg-neutral-500/30" />
              <div className="bg-neutral-400/60" />
            </div>
            <div className="h-9 rounded bg-neutral-200 border border-[#f46c38]/60 flex items-center justify-center">
              <span className="text-[8px] font-mono font-bold text-[#151312]">UPSCALED</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[8px] font-mono text-neutral-400">
            <span>UPSCALING</span>
            <span>REPORT</span>
          </div>
        </div>
      );
  }
}
