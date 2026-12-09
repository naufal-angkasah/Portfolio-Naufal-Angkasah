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
  { id: "certificates", depth: 4500, labelId: "Sertifikat", labelEn: "Certs", zoneName: "Abyssal Vault" },
  { id: "how-i-work", depth: 5400, labelId: "Cara Kerja", labelEn: "Workflow", zoneName: "Abyssal" },
  { id: "contact", depth: 6500, labelId: "Kontak", labelEn: "Contact", zoneName: "Hadal Trench" },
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
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
      setDepthMeters(Math.round(ratio * 6500));
      setProgressPct(ratio * 100);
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

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    DEPTH_ZONES.forEach((z) => {
      const el = document.getElementById(z.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const currentZone =
    DEPTH_ZONES.find((z) => z.id === activeId) ?? DEPTH_ZONES[0];

  return (
    <aside
      aria-label="Ocean Depth Navigation"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {/* Live Depth Telemetry Pill */}
      <div className="rounded-2xl border border-cyan-300/25 bg-slate-950/65 px-3 py-2 text-right shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        <div className="flex items-center justify-end gap-1.5">
          <span className="sonar-dot h-2 w-2 rounded-full bg-cyan-300" />
          <span className="font-mono text-[0.7rem] font-black tracking-wider text-cyan-200">
            -{depthMeters.toLocaleString("id-ID")}m
          </span>
        </div>
        <p className="mt-0.5 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-sky-200/70">
          {currentZone.zoneName}
        </p>
      </div>

      {/* Depth Gauge Rail & Waypoints */}
      <div className="relative flex flex-col items-end gap-2.5 rounded-3xl border border-white/10 bg-slate-950/50 px-2.5 py-3.5 backdrop-blur-xl">
        {/* Progress Rail */}
        <div className="pointer-events-none absolute bottom-4 right-[15px] top-4 w-[2px] overflow-hidden rounded-full bg-white/10">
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
              className="group relative flex items-center gap-2.5 py-0.5 text-right"
              title={`${zone.zoneName} (-${zone.depth}m)`}
            >
              <span
                className={`rounded-full px-2 py-0.5 text-[0.62rem] font-bold tracking-wider transition-all duration-200 ${
                  isActive
                    ? "bg-cyan-400/20 text-cyan-100 opacity-100 border border-cyan-300/35"
                    : "text-sky-100/55 opacity-0 group-hover:opacity-100 group-hover:bg-slate-900/80 group-hover:text-white"
                }`}
              >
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
