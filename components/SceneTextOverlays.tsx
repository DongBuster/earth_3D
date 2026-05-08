"use client";

import type { Scene } from "@/data/scenes";
import { AnimatePresence, motion, type MotionValue, useMotionValueEvent, useTransform } from "framer-motion";
import { useState } from "react";

type SceneTextOverlaysProps = {
  scenes: Scene[];
  scrollYProgress: MotionValue<number>;
};

export function SceneTextOverlays({ scenes, scrollYProgress }: SceneTextOverlaysProps) {
  const [activeScene, setActiveScene] = useState(0);
  const scene = scenes[activeScene] ?? scenes[0];
  const alignRight = activeScene >= 3;
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.74, 0.82], [1, 1, 0]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextScene = Math.min(scenes.length - 1, Math.max(0, Math.floor(latest * scenes.length)));
    setActiveScene((currentScene) => (currentScene === nextScene ? currentScene : nextScene));
  });

  return (
    <motion.div className="pointer-events-none absolute inset-0 z-40 h-full overflow-hidden" style={{ opacity: overlayOpacity }}>
      <AnimatePresence mode="wait">
        <motion.article
          key={scene.id}
          className={[
            "absolute top-[16vh] z-40 w-full min-w-0 max-w-[min(88vw,760px)] px-5 sm:px-8",
            alignRight ? "right-0 text-right md:right-[7vw]" : "left-0 md:left-[7vw]",
          ].join(" ")}
          initial={{ opacity: 0, y: 42, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -34, scale: 0.99 }}
          transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.38em]" style={{ color: scene.accentColor }}>
            {scene.cameraMode}
          </p>
          <h2 className="text-balance text-glow text-[clamp(3rem,8.8vw,8.8rem)] font-semibold leading-[0.86] tracking-normal text-white">
            {scene.title}
          </h2>
          <p className="mt-7 max-w-[42rem] text-balance text-xl font-light leading-relaxed text-white/86 sm:text-2xl">
            {scene.subtitle}
          </p>
          <p className={["mt-5 max-w-[34rem] text-sm leading-7 text-white/62 sm:text-base", alignRight ? "ml-auto" : ""].join(" ")}>
            {scene.description}
          </p>
        </motion.article>
      </AnimatePresence>
    </motion.div>
  );
}
