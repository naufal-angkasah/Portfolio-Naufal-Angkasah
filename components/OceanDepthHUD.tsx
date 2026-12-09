"use client";

import { useEffect, useState, useCallback } from "react";
import { useLanguage } from "@/context/LanguageContext";

type DepthZone = {
  id: string;
  depth: number;
  labelId: string;
  labelEn: string;
  zoneName: string;
};

const DEPTH_ZONES: DepthZone[] = [
  { id: "home", depth: 0, labelId: "Permukaan", labelEn: "Surface", zoneName: "Sunlight" },
  { id: "projects", depth: 200, labelId: "Proyek", labelEn: "Projects", zoneName: "Coral Shelf" },
  { id: "about", depth: 800, labelId: "Tentang", labelEn: "About", zoneName: "Twilight" },
  { id: "skills", depth: 2000, labelId: "Keahlian", labelEn: "Skills", zoneName: "Midnight" },
  { id: "experience", depth: 3200, labelId: "Pengalaman", labelEn: "Experience", zoneName: "Deep Current" },
  { id: "certificates", depth: 4500, labelId: "Sertifikat", labelEn: "Certs", zoneName: "Abyssal" },
  { id: "how-i-work", depth: 5400, labelId: "Cara Kerja", labelEn: "Workflow", zoneName: "Abyssal" },
  { id: "contact", depth: 6500, labelId: "Kontak", labelEn: "Contact", zoneName: "Hadal" },
];

export default function OceanDepthHUD() {
  const { language } = useLanguage();
  const [depthMeters, setDepthMeters] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const [activeId, setActiveId] = useState("home");

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateDepth = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
      setProgressPct(ratio * 100);

      // Compute piecewise depth anchored to actual DOM section positions
      // so expanding #projects (35 cards) or #certificates (37 cards) never desyncs depth vs zone
      const anchorY = scrollY + window.innerHeight * 0.35;
      const points: { top: number; depth: number; id: string }[] = [];

      for (const z of DEPTH_ZONES) {
        const el = document.getElementById(z.id);
        if (el) {
          points.push({
            top: el.offsetTop,
            depth: z.depth,
            id: z.id,
          });
        }
      }

      if (points.length === 0) {
        setDepthMeters(Math.round(ratio * 6500));
        return;
      }

      if (ratio >= 0.99) {
        setDepthMeters(6500);
        setActiveId(points[points.length - 1].id);
        return;
      }

      if (scrollY <= 10) {
        setDepthMeters(0);
        setActiveId(points[0].id);
        return;
      }

      let currentIdx = 0;
      for (let i = 0; i < points.length; i++) {
        if (anchorY >= points[i].top) {
          currentIdx = i;
        }
      }

      setActiveId(points[currentIdx].id);

      const curr = points[currentIdx];
      const next = points[currentIdx + 1];
      if (!next) {
        const remaining = Math.max(docHeight - curr.top, 1);
        const segProgress = Math.min(Math.max((scrollY - curr.top) / remaining, 0), 1);
        setDepthMeters(Math.round(curr.depth + segProgress * (6500 - curr.depth)));
      } else {
        const span = Math.max(next.top - curr.top, 1);
        const segProgress = Math.min(Math.max((anchorY - curr.top) / span, 0), 1);
        setDepthMeters(Math.round(curr.depth + segProgress * (next.depth - curr.depth)));
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateDepth();
        rafId = 0;
      });
    };

    updateDepth();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const resizeObs = new ResizeObserver(() => onScroll());
    resizeObs.observe(document.body);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      resizeObs.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const currentZone =
    DEPTH_ZONES.find((z) => z.id === activeId) ?? DEPTH_ZONES[0];

  const formattedDepth = depthMeters.toLocaleString(
    language === "id" ? "id-ID" : "en-US"
  );

  return (
    <aside
      aria-label="Ocean Depth Navigation"
      className="fixed right-2 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 min-[1420px]:flex 2xl:right-4"
    >
      {/* Compact Live Depth Telemetry Pill — fits cleanly inside 1440px right gutter */}
      <div className="w-[74px] rounded-2xl border border-cyan-300/25 bg-slate-950/80 px-2 py-2 text-center shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        <div className="flex items-center justify-center gap-1">
          <span className="sonar-dot h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
          <span className="font-mono text-[0.62rem] font-black tracking-tight text-cyan-200">
            -{formattedDepth}m
          </span>
        </div>
        <p className="mt-0.5 truncate text-[0.52rem] font-bold uppercase tracking-[0.12em] text-sky-200/70">
          {currentZone.zoneName}
        </p>
      </div>

      {/* Slim Depth Gauge Rail with Hover-Only Tooltips */}
      <div className="relative flex flex-col items-center gap-2.5 rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        {/* Progress Rail */}
        <div className="pointer-events-none absolute bottom-4 left-1/2 top-4 w-[2px] -translate-x-1/2 overflow-hidden rounded-full bg-white/10">
          <div
            className="w-full rounded-full bg-gradient-to-b from-sky-300 via-cyan-400 to-emerald-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-[height] duration-150"
            style={{ height: `${progressPct}%` }}
          />
        </div>

        {DEPTH_ZONES.map((zone) => {
          const isActive = activeId === zone.id;
          return (
            <button
              key={zone.id}
              onClick={() => scrollTo(zone.id)}
              className="group relative flex items-center justify-center p-0.5"
              aria-label={`${language === "id" ? zone.labelId : zone.labelEn} (-${zone.depth}m)`}
            >
              {/* Floating Tooltip Left of Rail (only visible on hover — zero idle overlap) */}
              <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-full border border-cyan-300/35 bg-slate-950/90 px-2.5 py-1 text-[0.65rem] font-bold tracking-wider text-cyan-100 opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                {language === "id" ? zone.labelId : zone.labelEn}
              </span>
              <span
                className={`relative z-10 h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                  isActive
                    ? "scale-125 border-cyan-200 bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.95)]"
                    : "border-cyan-200/40 bg-slate-900 group-hover:border-cyan-300 group-hover:bg-cyan-400/60"
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
