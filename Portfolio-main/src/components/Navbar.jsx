import { useState } from "react";
import { motion } from "motion/react";

export default function Navbar({ onNavigate, isMobile }) {
  const [isOpen, setIsOpen] = useState(false);
  const items = ["About", "Projects", "Skills", "Contact"];
  const navigate = (section) => {
    if (isMobile) document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
    else onNavigate(section);
    setIsOpen(false);
  };
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-cyan-300/10 bg-slate-950/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="text-xl font-black tracking-widest text-white">AYYANAR<span className="text-cyan-300">.</span></a>
        <button className="rounded-lg border border-cyan-300/30 px-3 py-2 text-cyan-200 sm:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation">{isOpen ? "Close" : "Menu"}</button>
        <nav className="hidden gap-8 sm:flex">{items.map((item) => <button key={item} onClick={() => navigate(item)} className="text-sm font-semibold text-slate-300 transition hover:text-cyan-300">{item}</button>)}</nav>
      </div>
      {isOpen && <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-4 border-t border-cyan-300/10 bg-slate-950 px-6 py-5 sm:hidden">{items.map((item) => <button key={item} onClick={() => navigate(item)} className="text-left text-slate-200">{item}</button>)}</motion.nav>}
    </header>
  );
}
