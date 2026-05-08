"use client";

import { ChevronDown, Play, Satellite } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export function Navbar() {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 240], ["rgba(2,4,13,.18)", "rgba(2,4,13,.72)"]);
  const borderColor = useTransform(scrollY, [0, 240], ["rgba(255,255,255,.06)", "rgba(255,255,255,.14)"]);

  return (
    <motion.header className="fixed left-0 right-0 top-0 z-[60] border-b backdrop-blur-2xl" style={{ backgroundColor, borderColor }}>
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="#journey" className="flex min-w-0 items-center gap-3" aria-label="Nano Earth home">
          <span className="h-5 w-8 rounded-full border border-gold-300/80 shadow-[0_0_18px_rgba(255,216,138,.38)]" />
          <span className="bg-gradient-to-r from-cyan-100 via-white to-gold-300 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl">Nano Earth</span>
        </a>
        <div className="hidden items-center gap-2 md:flex">
          <a href="#final-shot" className="cinematic-button min-h-11 px-4 py-2 text-sm"><Satellite className="h-4 w-4" />Explore Vietnam</a>
          <a href="#journey" className="cinematic-button min-h-11 px-4 py-2 text-sm"><Play className="h-4 w-4 fill-current" />Start Journey</a>
        </div>
        <a href="#journey" className="cinematic-button min-h-10 px-3 py-2 md:hidden" aria-label="Start journey">
          <ChevronDown className="h-4 w-4" />
        </a>
      </nav>
    </motion.header>
  );
}
