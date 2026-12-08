"use client";

import { useEffect, useRef } from "react";

// A turntable of the 3BC25M rendered in Blender (blender/valve_3bc25m.py),
// drawn to a canvas. In "scroll" mode the valve swings into place on load and
// then turns as the page scrolls; in "auto" mode it turns slowly on its own.
// The first frame sits underneath as a plain <img>, so there's always a valve
// on screen even before the rest of the frames arrive or if JS is off.

// Each turntable: its folder under /images/bis and how many frames it has.
const MODELS = {
  valve: { dir: "spin", frames: 72 }, // the 3BC25M (blender/valve_3bc25m.py)
  manifold: { dir: "manifold-spin", frames: 144 }, // blender/manifold.py
} as const;

const frameSrc = (dir: string, i: number) =>
  `/images/bis/${dir}/f${String(i).padStart(3, "0")}.webp`;

export function ValveSpin({
  model = "valve",
  mode = "scroll",
  turns = 0.5,
  className = "",
  priority = false,
  alt = "",
}: {
  model?: keyof typeof MODELS;
  mode?: "scroll" | "auto";
  /** For scroll mode: how much of a full turn one viewport of scrolling gives. */
  turns?: number;
  className?: string;
  priority?: boolean;
  alt?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const { dir, frames: FRAMES } = MODELS[model];
    const src = (i: number) => frameSrc(dir, i);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return;

    const images: HTMLImageElement[] = [];
    const ready: boolean[] = [];
    let raf = 0;
    let shown = -1;
    let visible = true;
    const start = performance.now();

    const size = () => {
      const r = el.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(r.width * dpr);
      cv.height = Math.round(r.height * dpr);
      shown = -1;
    };

    // Nearest loaded frame to the one we want, so a slow connection still
    // shows a turning valve rather than a blank.
    const nearest = (want: number) => {
      for (let d = 0; d < FRAMES / 2; d++) {
        const a = (want + d) % FRAMES;
        const b = (want - d + FRAMES) % FRAMES;
        if (ready[a]) return a;
        if (ready[b]) return b;
      }
      return -1;
    };

    const paint = (img: HTMLImageElement, alpha: number) => {
      const s = Math.min(cv.width / img.naturalWidth, cv.height / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
    };

    // In auto mode the turntable is drawn at a fractional position: the frame
    // before it, then the frame after it faded in on top, so a slow turn
    // glides between renders. Scroll mode shows one crisp frame at a time,
    // since a page held mid-scroll would otherwise sit on a soft double image.
    const blend = mode === "auto";
    const draw = (pos: number) => {
      const p = ((pos % FRAMES) + FRAMES) % FRAMES;
      const i = blend ? Math.floor(p) : Math.round(p) % FRAMES;
      const a = nearest(i);
      if (a < 0) return;
      const next = (i + 1) % FRAMES;
      // Blend in sixteenths: smooth to the eye, and an unchanged key skips
      // redrawing when nothing has moved.
      const mix = blend && ready[next] && a === i ? Math.round((p - i) * 16) / 16 : 0;
      const key = a * 32 + Math.round(mix * 16);
      if (key === shown) return;
      shown = key;
      ctx.clearRect(0, 0, cv.width, cv.height);
      paint(images[a], 1);
      if (mix > 0) paint(images[next], mix);
      ctx.globalAlpha = 1;
      if (cv.style.opacity !== "1") {
        cv.style.opacity = "1";
        const poster = cv.previousElementSibling as HTMLElement | null;
        if (poster) poster.style.opacity = "0";
      }
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      let pos: number;
      if (mode === "auto") {
        pos = ((now - start) / 9000) * FRAMES; // one turn every 9 s
      } else {
        // Swing in: the last quarter-turn, easing out over 1.8 s.
        const t = Math.min(1, (now - start) / 1800);
        const intro = -(1 - Math.pow(1 - t, 3)) * (FRAMES / 4) + FRAMES / 4;
        const scroll = (window.scrollY / window.innerHeight) * turns * FRAMES;
        pos = scroll - intro;
      }
      draw(pos);
    };

    size();
    // Load frames outward from frame 0 so the swing-in and the start of the
    // scroll come first.
    const order = Array.from({ length: FRAMES }, (_, i) => i).sort((a, b) => {
      const da = Math.min(a, FRAMES - a);
      const db = Math.min(b, FRAMES - b);
      return da - db;
    });
    // Frames download once the turntable is near the screen (straight away for
    // the hero). A turntable hidden at this screen size never intersects, so
    // it never downloads.
    let loading = false;
    const load = () => {
      if (loading) return;
      loading = true;
      for (const i of order) {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          ready[i] = true;
        };
        img.src = src(i);
        images[i] = img;
      }
    };
    if (priority) load();

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) load();
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);
    const ro = new ResizeObserver(size);
    ro.observe(el);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [model, mode, turns, priority]);

  return (
    <div ref={wrap} className={`relative ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- must match the canvas frames exactly */}
      <img
        src={frameSrc(MODELS[model].dir, 0)}
        alt={alt}
        width={1000}
        height={834}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
        className="absolute inset-0 h-full w-full object-contain"
      />
      <canvas
        ref={canvas}
        aria-hidden
        className="absolute inset-0 h-full w-full opacity-0"
      />
    </div>
  );
}
