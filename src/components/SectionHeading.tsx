interface SectionHeadingProps {
  topWord: string;
  bottomWord: string;
  eyebrow?: string;
}

export function SectionHeading({ topWord, bottomWord, eyebrow }: SectionHeadingProps) {
  return (
    <div className="mb-8 sm:mb-10">
      {eyebrow && (
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.9] text-4xl sm:text-5xl lg:text-6xl select-none">
        <span className="block text-[#0e0e0e] dark:text-white">{topWord}</span>
        <span className="block text-neutral-300 dark:text-[#353332]">{bottomWord}</span>
      </h2>
    </div>
  );
}
