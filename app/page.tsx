"use client";

import { EarthSequenceCanvas } from "@/components/EarthSequenceCanvas";
import { Footer } from "@/components/Footer";
import { GeoHUD } from "@/components/GeoHUD";
import { Navbar } from "@/components/Navbar";
import { SceneTextOverlays } from "@/components/SceneTextOverlays";
import { scenes } from "@/data/scenes";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ExternalLink, Map, Play } from "lucide-react";
import { useRef, useState } from "react";

const ANIMATION_END_PROGRESS = 0.88;

export default function HomePage() {
  const journeyRef = useRef<HTMLElement>(null);
  const [activeScene, setActiveScene] = useState(0);
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });

  const journeyProgress = useTransform(scrollYProgress, [0, ANIMATION_END_PROGRESS], [0, 1], { clamp: true });
  const timelineScale = journeyProgress;
  const scrollHintOpacity = useTransform(journeyProgress, [0, 0.07], [1, 0]);
  const finalHeroOpacity = useTransform(journeyProgress, [0.78, 0.9], [0, 1]);
  const finalHeroY = useTransform(journeyProgress, [0.78, 0.9], [40, 0]);

  useMotionValueEvent(journeyProgress, "change", (latest) => {
    const nextScene = Math.min(scenes.length - 1, Math.floor(latest * scenes.length));
    setActiveScene((currentScene) => (currentScene === nextScene ? currentScene : nextScene));
  });

  const scrollToScene = (index: number) => {
    const journey = journeyRef.current;
    if (!journey) return;
    const start = window.scrollY + journey.getBoundingClientRect().top;
    const travel = Math.max(1, journey.offsetHeight - window.innerHeight);
    window.scrollTo({ top: start + travel * ANIMATION_END_PROGRESS * (index / scenes.length), behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen overflow-x-clip bg-space-radial text-white">
      <Navbar />

      <section id="journey" ref={journeyRef} className="atmospheric-noise relative z-10" style={{ height: "720vh" }}>
        <div className="relative sticky top-0 h-[100svh] min-h-screen overflow-hidden">
          <EarthSequenceCanvas scenes={scenes} scrollYProgress={journeyProgress} className="absolute inset-0 h-full w-full" />
          <SceneTextOverlays scenes={scenes} scrollYProgress={journeyProgress} />
          <GeoHUD scenes={scenes} scrollYProgress={journeyProgress} />

          <motion.div
            id="final-shot"
            className="pointer-events-none absolute inset-0 z-50 flex h-full items-end justify-center px-5 pb-[8svh] sm:px-8 sm:pb-[14svh]"
            style={{ opacity: finalHeroOpacity, y: finalHeroY }}
          >
            <div className="max-w-[22rem] text-center sm:max-w-5xl">
              <p className="mb-3 text-[0.62rem] font-medium uppercase tracking-[0.26em] text-gold-200/82 sm:mb-4 sm:text-xs sm:tracking-[0.36em]">
                Final satellite perspective
              </p>
              <h1 className="text-balance text-glow text-[clamp(2.15rem,10vw,3.2rem)] font-semibold leading-[0.9] tracking-normal sm:text-[clamp(3.1rem,8vw,8.4rem)] sm:leading-[0.88]">
                Northern Vietnam, held in orbit.
              </h1>
              <p className="mx-auto mt-4 max-w-[20rem] text-balance text-sm leading-6 text-white/70 sm:mt-6 sm:max-w-2xl sm:text-lg sm:leading-8 sm:text-white/66">
                Half the country falls beyond the frame as the Hanoi region, Red River systems, terrain relief, and city light gather into the closing shot.
              </p>
              <div className="pointer-events-auto mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row">
                <a className="cinematic-button min-h-11 border-gold-300/34 bg-gold-400/10 px-5 py-2.5 text-sm sm:min-h-12 sm:px-6 sm:py-3 sm:text-base" href="#journey">
                  <Play className="h-4 w-4 fill-current" />
                  Replay Journey
                </a>
                <a className="cinematic-button min-h-11 px-5 py-2.5 text-sm sm:min-h-12 sm:px-6 sm:py-3 sm:text-base" href="https://www.openstreetmap.org/#map=8/21.028/105.854" target="_blank" rel="noreferrer">
                  <Map className="h-4 w-4" />
                  Open Hanoi Map
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="pointer-events-none fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex lg:right-8">
          {scenes.map((scene, index) => (
            <button key={scene.id} type="button" onClick={() => scrollToScene(index)} className="group pointer-events-auto flex items-center justify-end gap-3" aria-label={`Jump to ${scene.title}`}>
              <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs uppercase tracking-[0.24em] text-white/46 opacity-0 transition-all duration-300 group-hover:max-w-44 group-hover:opacity-100">{scene.title}</span>
              <span className={["h-2.5 w-2.5 rounded-full border transition-all duration-300", activeScene === index ? "scale-125 border-gold-300 bg-gold-300 shadow-[0_0_18px_rgba(255,216,138,0.72)]" : "border-white/28 bg-white/10"].join(" ")} />
            </button>
          ))}
        </div>

        <div className="pointer-events-none fixed bottom-6 left-1/2 z-40 w-[min(88vw,760px)] -translate-x-1/2">
          <div className="mb-3 flex items-center justify-between gap-3 text-[0.58rem] uppercase tracking-[0.28em] text-white/38">
            <AnimatePresence mode="wait">
              <motion.span key={scenes[activeScene].id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }} className="min-w-0 truncate">
                {scenes[activeScene].title}
              </motion.span>
            </AnimatePresence>
            <span>{String(activeScene + 1).padStart(2, "0")} / {String(scenes.length).padStart(2, "0")}</span>
          </div>
          <div className="h-px overflow-hidden rounded-full bg-white/14">
            <motion.div className="h-full origin-left bg-gradient-to-r from-cyan-200 via-gold-300 to-orbit-green" style={{ scaleX: timelineScale }} />
          </div>
        </div>

        <motion.div className="pointer-events-none fixed bottom-24 left-1/2 z-40 hidden -translate-x-1/2 flex-col items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/42 sm:flex" style={{ opacity: scrollHintOpacity }}>
          <ArrowDown className="h-5 w-5 animate-bounce text-gold-200/80" />
          Scroll to begin
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
