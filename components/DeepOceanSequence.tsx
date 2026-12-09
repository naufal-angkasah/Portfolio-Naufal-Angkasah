"use client";

import { useEffect, useRef } from "react";

const TOTAL_FRAMES = 60;
const FRAME_PATH = (index: number) =>
  `/ocean-sequence/frame-${String(index + 1).padStart(3, "0")}.webp`;

export default function DeepOceanSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const images: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(
      null
    );
    const loaded: boolean[] = new Array(TOTAL_FRAMES).fill(false);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let currentFrame = 0;
    let targetFrame = 0;
    let lastDrawnIndex = -1;
    let animId = 0;
    let isDisposed = false;
    let isPaused = false;

    const drawCover = (img: HTMLImageElement) => {
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;
      const scale = Math.max(width / iw, height / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (width - dw) * 0.5;
      const dy = (height - dh) * 0.5;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const findNearestLoaded = (idx: number): number => {
      if (loaded[idx]) return idx;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        if (idx - offset >= 0 && loaded[idx - offset]) return idx - offset;
        if (idx + offset < TOTAL_FRAMES && loaded[idx + offset])
          return idx + offset;
      }
      return -1;
    };

    const renderFrame = (force = false) => {
      const nearest = findNearestLoaded(Math.round(currentFrame));
      if (nearest === -1) return;
      if (!force && nearest === lastDrawnIndex) return;
      const img = images[nearest];
      if (!img) return;
      drawCover(img);
      lastDrawnIndex = nearest;
    };

    const setupCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame(true);
    };

    const computeTargetFrame = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        targetFrame = 0;
        return;
      }
      const progress = Math.min(Math.max(window.scrollY / docHeight, 0), 1);
      targetFrame = progress * (TOTAL_FRAMES - 1);
    };

    const loadSingleFrame = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (isDisposed || loaded[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.src = FRAME_PATH(idx);
        img.onload = () => {
          if (isDisposed) return;
          images[idx] = img;
          loaded[idx] = true;
          if (idx === 0 || lastDrawnIndex === -1) {
            renderFrame(true);
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    // Progressive loading: 1) frame 0 immediately, 2) wait 600ms so initial page/LCP finishes cleanly,
    // 3) anchor keyframes + small batches of 3 to avoid network congestion / ERR_ABORTED
    const preloadSequence = async () => {
      await loadSingleFrame(0);
      await new Promise((r) => setTimeout(r, 600));
      if (isDisposed) return;

      const anchors: number[] = [];
      for (let i = 6; i < TOTAL_FRAMES; i += 6) anchors.push(i);
      if (anchors[anchors.length - 1] !== TOTAL_FRAMES - 1) {
        anchors.push(TOTAL_FRAMES - 1);
      }
      for (let start = 0; start < anchors.length; start += 3) {
        if (isDisposed) break;
        await Promise.all(anchors.slice(start, start + 3).map((i) => loadSingleFrame(i)));
      }
      renderFrame(true);

      const remaining: number[] = [];
      for (let i = 1; i < TOTAL_FRAMES; i++) {
        if (!loaded[i]) remaining.push(i);
      }
      const BATCH_SIZE = 3;
      for (let start = 0; start < remaining.length; start += BATCH_SIZE) {
        if (isDisposed) break;
        const batch = remaining.slice(start, start + BATCH_SIZE);
        await Promise.all(batch.map((i) => loadSingleFrame(i)));
      }
    };

    setupCanvas();
    computeTargetFrame();
    currentFrame = targetFrame;
    preloadSequence();

    const tick = () => {
      if (!isPaused) {
        computeTargetFrame();
        if (prefersReducedMotion) {
          currentFrame = targetFrame;
        } else {
          const diff = targetFrame - currentFrame;
          if (Math.abs(diff) > 0.02) {
            currentFrame += diff * 0.14;
          } else {
            currentFrame = targetFrame;
          }
        }
        renderFrame(false);
      }
      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);

    const onResize = () => setupCanvas();
    const onVisibilityChange = () => {
      isPaused = document.hidden;
    };

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 -z-20 pointer-events-none overflow-hidden bg-[#031226]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Atmospheric underwater vignette & subtle readability scrim */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(3,18,38,0.18)_0%,rgba(2,10,24,0.58)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#031226]/30 via-[#031226]/20 to-[#010713]/65" />
    </div>
  );
}
