"use client";

type OceanDividerProps = {
  depth: string;
  zone: string;
  subtitle?: string;
};

export default function OceanDivider({ depth, zone, subtitle }: OceanDividerProps) {
  return (
    <div
      className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-2 lg:px-8"
      aria-hidden="true"
    >
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-cyan-300/30 to-cyan-300/50" />
      <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-300/25 bg-slate-950/55 px-4 py-1.5 text-[0.65rem] font-black uppercase tracking-[0.26em] text-cyan-200/90 shadow-[0_0_24px_rgba(34,211,238,0.12)] backdrop-blur-xl">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
        <span className="font-mono text-emerald-300">{depth}</span>
        <span className="text-white/30">•</span>
        <span>{zone}</span>
        {subtitle && (
          <>
            <span className="hidden text-white/30 sm:inline">•</span>
            <span className="hidden text-sky-200/65 sm:inline">{subtitle}</span>
          </>
        )}
      </div>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-cyan-300/30 to-cyan-300/50" />
    </div>
  );
}
