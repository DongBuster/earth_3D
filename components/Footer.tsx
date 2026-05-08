import { Mail, Orbit, Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#02040d] px-5 py-16 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_1.1fr]">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-cyan-100/20 bg-cyan-100/8 shadow-hud-cyan"><Orbit className="h-5 w-5 text-cyan-100" /></span>
            <span className="bg-gradient-to-r from-cyan-100 via-white to-gold-300 bg-clip-text text-2xl font-semibold text-transparent">Nano Earth</span>
          </div>
          <p className="max-w-sm text-sm leading-7 text-white/56">A cinematic orbital descent from full Earth into northern Vietnam, designed for premium documentary-style geo storytelling.</p>
        </div>
        <div><h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-white/72">Journey</h3><p className="text-sm leading-7 text-white/52">Full Earth<br />Asia<br />Southeast Asia<br />Vietnam<br />Northern Vietnam<br />Hanoi</p></div>
        <div><h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-white/72">Technology</h3><p className="text-sm leading-7 text-white/52">Next.js Static Export<br />Framer Motion<br />Canvas Sequence Engine<br />Tailwind CSS</p></div>
        <div>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-white/72">Contact</h3>
          <div className="mb-5 flex items-center gap-3 text-sm text-white/58"><Mail className="h-4 w-4 text-gold-200" />studio@nanoearth.local</div>
          <form className="flex min-w-0 gap-2">
            <input type="email" placeholder="Email for launch notes" className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/6 px-4 py-3 text-sm text-white outline-none placeholder:text-white/34" />
            <button className="cinematic-button min-h-12 px-4" type="submit" aria-label="Subscribe"><Send className="h-4 w-4" /></button>
          </form>
        </div>
      </div>
    </footer>
  );
}
