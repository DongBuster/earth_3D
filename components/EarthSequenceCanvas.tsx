"use client";

import type { Scene } from "@/data/scenes";
import { motion, type MotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";

const FRAME_COUNT = 216;
const PRELOAD_RADIUS = 34;
const MAX_CACHED_FRAMES = 96;
const MAX_DPR = 2;
const FRAME_LERP = 0.18;

type CanvasSize = { width: number; height: number; dpr: number };
type Priority = "high" | "low" | "auto";
type PrioritizedImage = HTMLImageElement & { fetchPriority?: Priority };

export type EarthSequenceCanvasProps = {
  scenes: Scene[];
  scrollYProgress?: MotionValue<number>;
  className?: string;
};

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
const frameForProgress = (progress: number) =>
  Math.min(FRAME_COUNT, Math.max(1, Math.round(clamp(progress) * (FRAME_COUNT - 1)) + 1));
const frameSource = (frame: number) => `/imgs/ezgif-frame-${String(frame).padStart(3, "0")}.jpg`;

const drawCover = (ctx: CanvasRenderingContext2D, image: HTMLImageElement, width: number, height: number) => {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = Math.round(image.naturalWidth * scale);
  const drawHeight = Math.round(image.naturalHeight * scale);
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(image, Math.round((width - drawWidth) / 2), Math.round((height - drawHeight) / 2), drawWidth, drawHeight);
};

export function EarthSequenceCanvas({ scenes, scrollYProgress, className }: EarthSequenceCanvasProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageCache = useRef<Map<number, HTMLImageElement>>(new Map());
  const inFlightFrames = useRef<Set<number>>(new Set());
  const failedFrames = useRef<Set<number>>(new Set());
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const lastDrawnFrame = useRef(0);
  const lastPreloadedFrame = useRef(0);
  const lastRequestedFrame = useRef(1);
  const lastRenderedImage = useRef<HTMLImageElement | null>(null);
  const sizeRef = useRef<CanvasSize>({ width: 0, height: 0, dpr: 1 });
  const needsRedraw = useRef(true);

  const { scrollYProgress: localScrollProgress } = useScroll({
    target: rootRef,
    offset: ["start end", "end start"],
  });
  const sourceProgress = scrollYProgress ?? localScrollProgress;
  const opacity = useTransform(sourceProgress, [0, 0.08, 0.92, 1], [0.96, 1, 1, 0.92]);

  useMotionValueEvent(sourceProgress, "change", (latest) => {
    targetProgress.current = clamp(latest);
  });

  const trimCache = useCallback((centerFrame: number) => {
    if (imageCache.current.size <= MAX_CACHED_FRAMES) return;
    const removableFrames = [...imageCache.current.keys()]
      .filter((frame) => frame !== lastDrawnFrame.current)
      .sort((a, b) => Math.abs(b - centerFrame) - Math.abs(a - centerFrame));
    while (imageCache.current.size > MAX_CACHED_FRAMES && removableFrames.length > 0) {
      const frame = removableFrames.shift();
      if (frame) imageCache.current.delete(frame);
    }
  }, []);

  const requestFrame = useCallback((frame: number, priority: Priority = "auto") => {
    if (imageCache.current.has(frame) || inFlightFrames.current.has(frame) || failedFrames.current.has(frame)) return;
    inFlightFrames.current.add(frame);
    const image: PrioritizedImage = new Image();
    image.decoding = "async";
    image.fetchPriority = priority;
    const commit = () => {
      imageCache.current.set(frame, image);
      inFlightFrames.current.delete(frame);
      trimCache(lastRequestedFrame.current);
      needsRedraw.current = true;
    };
    image.onload = () => {
      if (typeof image.decode === "function") image.decode().then(commit).catch(commit);
      else commit();
    };
    image.onerror = () => {
      failedFrames.current.add(frame);
      inFlightFrames.current.delete(frame);
    };
    image.src = frameSource(frame);
  }, [trimCache]);

  const preloadWindow = useCallback((centerFrame: number) => {
    lastRequestedFrame.current = centerFrame;
    requestFrame(centerFrame, "high");
    for (let offset = 1; offset <= PRELOAD_RADIUS; offset += 1) {
      const before = centerFrame - offset;
      const after = centerFrame + offset;
      if (after <= FRAME_COUNT) requestFrame(after, offset < 10 ? "high" : "low");
      if (before >= 1) requestFrame(before, "low");
    }
  }, [requestFrame]);

  const nearestReadyImage = useCallback((targetFrame: number) => {
    const exact = imageCache.current.get(targetFrame);
    if (exact) return { frame: targetFrame, image: exact };
    for (let offset = 1; offset <= PRELOAD_RADIUS; offset += 1) {
      const after = imageCache.current.get(targetFrame + offset);
      if (after) return { frame: targetFrame + offset, image: after };
      const before = imageCache.current.get(targetFrame - offset);
      if (before) return { frame: targetFrame - offset, image: before };
    }
    return lastRenderedImage.current ? { frame: lastDrawnFrame.current, image: lastRenderedImage.current } : null;
  }, []);

  useEffect(() => {
    targetProgress.current = clamp(sourceProgress.get());
    currentProgress.current = targetProgress.current;
    const initialFrame = frameForProgress(targetProgress.current);
    preloadWindow(initialFrame);
    lastPreloadedFrame.current = initialFrame;
  }, [preloadWindow, sourceProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const width = Math.max(1, window.innerWidth);
      const height = Math.max(1, window.innerHeight);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      sizeRef.current = { width, height, dpr };
      needsRedraw.current = true;
    };
    resize();
    window.addEventListener("resize", resize);
    window.visualViewport?.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      window.visualViewport?.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true, desynchronized: true });
    if (!canvas || !context) return undefined;
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    let animationFrame = 0;
    const render = () => {
      currentProgress.current = mix(currentProgress.current, targetProgress.current, FRAME_LERP);
      const targetFrame = frameForProgress(currentProgress.current);
      if (targetFrame !== lastPreloadedFrame.current) {
        preloadWindow(targetFrame);
        lastPreloadedFrame.current = targetFrame;
      }
      const ready = nearestReadyImage(targetFrame);
      if (ready && (needsRedraw.current || ready.frame !== lastDrawnFrame.current)) {
        const { width, height, dpr } = sizeRef.current;
        context.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawCover(context, ready.image, width, height);
        lastDrawnFrame.current = ready.frame;
        lastRenderedImage.current = ready.image;
        needsRedraw.current = false;
      }
      animationFrame = requestAnimationFrame(render);
    };
    animationFrame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrame);
  }, [nearestReadyImage, preloadWindow]);

  return (
    <motion.div ref={rootRef} className={["pointer-events-none h-full min-h-screen w-full overflow-hidden", className].filter(Boolean).join(" ")} style={{ opacity }} aria-hidden="true">
      <span className="sr-only">{scenes.length} cinematic geo scenes</span>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full transform-gpu [filter:contrast(1.05)_saturate(1.06)]" />
      <div className="absolute inset-0 z-20 bg-[radial-gradient(circle_at_50%_48%,transparent_0%,transparent_50%,rgba(2,4,13,0.06)_78%,rgba(2,4,13,0.34)_100%)]" />
      <div className="absolute inset-0 z-20 mix-blend-screen opacity-24 [background:linear-gradient(115deg,rgba(130,234,255,0.05),transparent_36%,rgba(255,184,92,0.08)_78%,transparent)]" />
    </motion.div>
  );
}
