"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Eye, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects, categories, type Project } from "@/data/projects";
import { getLocalizedProject } from "@/data/projects.en";
import { useLanguage } from "@/context/LanguageContext";

// ════ Project Card Component with Viewport-Aware Hover-Paused Slideshow ════
function ProjectCard({
  project,
  index,
  language,
}: {
  project: Project;
  index: number;
  language: "id" | "en";
}) {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const localized = getLocalizedProject(project, language);

  const images =
    project.screenshots && project.screenshots.length > 0
      ? project.screenshots
      : project.screenshot
        ? [project.screenshot]
        : null;

  const totalSlides = images ? images.length : project.visuals.length;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: "100px 0px", threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (totalSlides <= 1 || isHovered || !isInView) return;

    const interval = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % totalSlides);
    }, 3600);

    return () => clearInterval(interval);
  }, [totalSlides, isHovered, isInView]);

  const activeIdx = currentImgIndex % totalSlides;

  return (
    <article
      ref={cardRef}
      className="portfolio-card group block cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/projects/${project.slug}`} className="block">
        {/* Image Area with Stable Slideshow */}
        <div className="portfolio-card-image relative overflow-hidden">
          {images ? (
            <div
              className="portfolio-card-image-bg relative h-full w-full"
              style={{ background: project.visuals[0].gradient, padding: 0 }}
            >
              <div className="absolute inset-0 h-full w-full">
                <Image
                  src={images[activeIdx]}
                  alt={`${localized.title} — Slide ${activeIdx + 1}`}
                  fill
                  priority={index < 4}
                  loading={index < 6 ? "eager" : "lazy"}
                  decoding="async"
                  sizes="(max-width: 640px) 92vw, (max-width: 1280px) 46vw, 400px"
                  className="object-contain p-1.5 transition-all duration-500 group-hover:scale-105"
                />
              </div>

              {/* Gallery Indicator Dots */}
              {images.length > 1 && (
                <div className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/55 px-2.5 py-1 backdrop-blur-md">
                  {images.map((_, dotIdx) => (
                    <div
                      key={dotIdx}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        dotIdx === activeIdx ? "w-4 bg-cyan-400" : "w-1.5 bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div
              className="portfolio-card-image-bg transition-colors duration-500"
              style={{
                background:
                  project.visuals[activeIdx % project.visuals.length].gradient,
              }}
            >
              <span>{project.visuals[activeIdx % project.visuals.length].icon}</span>
            </div>
          )}

          <div className="portfolio-card-overlay">
            <span className="portfolio-card-overlay-btn">
              <Eye size={14} /> {language === "id" ? "Detail Projek" : "Project Details"}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="portfolio-card-body">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="portfolio-card-category">{project.type}</span>
            {project.demoUrl ? (
              <span
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  window.open(project.demoUrl, "_blank", "noopener,noreferrer");
                }}
                className="live-demo-bubble cursor-pointer"
                title={language === "id" ? "Buka Live Demo di Tab Baru" : "Open Live Demo in New Tab"}
              >
                <span>Live Demo</span>
                <ExternalLink size={13} />
              </span>
            ) : project.repoUrl ? (
              <span
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  window.open(project.repoUrl, "_blank", "noopener,noreferrer");
                }}
                className="github-repo-bubble cursor-pointer"
                title={language === "id" ? "Buka Repository GitHub di Tab Baru" : "Open GitHub Repository"}
              >
                <FaGithub size={13} />
                <span>GitHub</span>
              </span>
            ) : (
              <span className="rounded-full border border-cyan-400/25 bg-cyan-950/60 px-2.5 py-1 text-[0.65rem] font-bold text-cyan-200/80">
                {project.statusBadge || "Research"}
              </span>
            )}
          </div>

          <h3 className="text-xl font-black text-white transition-colors group-hover:text-cyan-200">
            {localized.title}
          </h3>

          <p className="mt-3 min-h-14 text-sm leading-7 text-sky-100/68">
            {localized.desc}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.slice(0, 3).map((item) => (
              <span
                key={item}
                className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-cyan-100"
              >
                {item}
              </span>
            ))}
            {project.stack.length > 3 && (
              <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-cyan-100/50">
                +{project.stack.length - 3}
              </span>
            )}
          </div>

          {/* Action Link Footer */}
          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-bold text-cyan-300">
            <span className="inline-flex items-center gap-1 group-hover:underline">
              {language === "id" ? "Lihat Detail Halaman" : "View Project Detail"}{" "}
              <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
            </span>
            <span className="text-[0.7rem] text-sky-100/40">
              {language === "id" ? "Halaman Detail" : "Dedicated Page"}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function FeaturedProjects() {
  const { language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const projectCounts: Record<string, number> = {
    All: projects.length,
    ...Object.fromEntries(
      categories.slice(1).map((cat) => [
        cat,
        projects.filter((p) => p.category === cat).length,
      ])
    ),
  };

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const visibleProjects = showAll ? filtered : filtered.slice(0, 6);
  const hiddenCount = Math.max(filtered.length - 6, 0);

  const handleFilterChange = (cat: string) => {
    setActiveFilter(cat);
    setShowAll(false);
  };

  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.35em] text-cyan-200">
            Portfolio Showcase
          </p>
          <h2 className="mt-3 text-4xl font-black text-white md:text-5xl">
            Featured Projects
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-sky-100/70">
            {language === "id"
              ? `Koleksi ${projects.length} projek unggulan mencakup AI & Data, Full Stack Enterprise, Web Development, Network Security, hingga Education. Setiap projek dilengkapi halaman detail mandiri serta tautan Live Demo atau GitHub.`
              : `A curated collection of ${projects.length} projects spanning AI & Data, Full Stack Enterprise, Web Development, Network Security, and Education. Each project features a dedicated detail page with Live Demo or GitHub links.`}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 self-start rounded-2xl border border-cyan-400/20 bg-cyan-950/50 px-4 py-2.5 backdrop-blur-md md:self-auto">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-bold text-cyan-200">
            {language === "id"
              ? `${projects.length} Total Projek Aktif`
              : `${projects.length} Active Projects`}
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="mt-10 flex flex-wrap gap-2.5">
        {categories.map((cat) => {
          const isActive = activeFilter === cat;
          const count = projectCounts[cat] || 0;
          return (
            <button
              key={cat}
              onClick={() => handleFilterChange(cat)}
              className={`portfolio-filter-btn ${isActive ? "active" : ""}`}
            >
              <span>{cat === "All" && language === "id" ? "Semua" : cat}</span>
              <span
                className={`ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[0.65rem] font-black ${
                  isActive
                    ? "bg-slate-950 text-cyan-300"
                    : "bg-white/10 text-sky-100/60"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid — deterministic render with zero ghost cards on tab switch */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <ProjectCard
            key={`${activeFilter}-${project.slug}`}
            project={project}
            index={index}
            language={language}
          />
        ))}
      </div>

      {/* Show More / Show Less Button */}
      {filtered.length > 6 && (
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="experience-show-more-btn"
          >
            {showAll ? (
              <>
                <ChevronUp size={18} />{" "}
                {language === "id" ? "Tampilkan Lebih Sedikit" : "Show Less"}
              </>
            ) : (
              <>
                <ChevronDown size={18} />{" "}
                {language === "id"
                  ? `Lihat ${hiddenCount} Projek Lainnya`
                  : `View ${hiddenCount} More Projects`}
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
