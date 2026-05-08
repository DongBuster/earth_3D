"use client";

import type { Scene } from "@/data/scenes";
import { motion, type MotionValue, useMotionValueEvent, useTransform } from "framer-motion";
import { Crosshair, MapPin, Orbit, RadioTower } from "lucide-react";
import { useState } from "react";

type GeoHUDProps = { scenes: Scene[]; scrollYProgress: MotionValue<number> };

const telemetry = [
  { coordinates: "0.0000 N / 104.0000 E", altitude: "35,786 km", velocity: "0.14 deg/s" },
  { coordinates: "31.2304 N / 121.4737 E", altitude: "18,420 km", velocity: "0.31 deg/s" },
  { coordinates: "13.7563 N / 100.5018 E", altitude: "7,800 km", velocity: "0.76 deg/s" },
  { coordinates: "16.0544 N / 108.2022 E", altitude: "2,340 km", velocity: "1.42 km/s" },
  { coordinates: "21.0278 N / 105.8342 E", altitude: "410 km", velocity: "0.62 km/s" },
  { coordinates: "21.0285 N / 105.8542 E", altitude: "86 km", velocity: "0.18 km/s" },
];

export function GeoHUD({ scenes, scrollYProgress }: GeoHUDProps) {
  const [activeScene, setActiveScene] = useState(0);
  const hudOpacity = useTransform(scrollYProgress, [0.03, 0.14, 0.94, 1], [0, 1, 1, 0.55]);
  const reticleScale = useTransform(scrollYProgress, [0, 0.58, 1], [1.18, 0.82, 0.66]);
  const reticleRotate = useTransform(scrollYProgress, [0, 1], [0, 52]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextScene = Math.min(scenes.length - 1, Math.floor(latest * scenes.length));
    setActiveScene((currentScene) => (currentScene === nextScene ? currentScene : nextScene));
  });

  const currentTelemetry = telemetry[activeScene] ?? telemetry[0];
  const active = scenes[activeScene] ?? scenes[0];

  return (
    <motion.div className="pointer-events-none absolute inset-0 z-30 hidden h-full overflow-hidden sm:block" style={{ opacity: hudOpacity }} aria-hidden="true">
      <div className="hud-grid absolute inset-x-[8vw] top-[14svh] h-[72svh] opacity-35" />
      <motion.div className="absolute left-1/2 top-1/2 h-[min(58vw,58vh)] w-[min(58vw,58vh)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-100/14" style={{ scale: reticleScale, rotate: reticleRotate }}>
        <div className="absolute inset-6 rounded-full border border-dashed border-gold-300/22" />
        <div className="absolute inset-14 rounded-full border border-cyan-100/12" />
      </motion.div>
      <div className="absolute left-8 top-28 w-64 lg:left-10">
        <div className="mb-4 flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-cyan-100/72">
          <RadioTower className="h-4 w-4" /> Orbital Telemetry
        </div>
        <div className="space-y-3 border-l border-cyan-100/18 pl-4 text-xs text-white/62">
          <div><span className="block text-white/34">Coordinates</span><span className="font-medium text-cyan-50/86">{currentTelemetry.coordinates}</span></div>
          <div><span className="block text-white/34">Altitude</span><span className="font-medium text-gold-200/90">{currentTelemetry.altitude}</span></div>
          <div><span className="block text-white/34">Velocity</span><span className="font-medium text-white/82">{currentTelemetry.velocity}</span></div>
        </div>
      </div>
      <div className="absolute bottom-[18svh] right-8 w-72 lg:right-10">
        <div className="mb-4 flex items-center justify-end gap-2 text-right text-[0.68rem] font-medium uppercase tracking-[0.28em] text-gold-200/78">
          Target Acquisition <Crosshair className="h-4 w-4" />
        </div>
        <div className="border border-white/10 bg-hud-panel p-4 text-right shadow-hud-cyan backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.26em] text-white/40">Camera Mode</p>
          <p className="mt-2 text-lg font-semibold text-white">{active.cameraMode}</p>
          <div className="my-4 h-px bg-gold-line" />
          <div className="flex items-center justify-end gap-2 text-sm text-white/68"><MapPin className="h-4 w-4" style={{ color: active.accentColor }} />{active.title}</div>
        </div>
      </div>
      <div className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 items-center gap-5 text-[0.65rem] uppercase tracking-[0.34em] text-white/34 md:flex">
        <Orbit className="h-4 w-4 animate-orbital-spin text-cyan-100/54" />
        <span>geospatial lock</span><span className="h-px w-20 bg-gold-line" /><span>northern vietnam</span>
      </div>
    </motion.div>
  );
}
