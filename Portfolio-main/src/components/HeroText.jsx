import { motion } from "motion/react";

export default function HeroText() {
  return (
    <div className="z-10 mx-auto mt-20 max-w-6xl px-6 text-center md:mt-36 md:text-left">
      <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }} className="mb-4 text-sm font-semibold uppercase tracking-[.35em] text-cyan-300">Welcome to my universe</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .45 }} className="text-5xl font-black tracking-tight text-white sm:text-6xl md:text-7xl">
        Hi, I'm <span className="text-cyan-300">Ayyanar N</span>
      </motion.h1>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .7 }} className="mt-5 max-w-2xl text-xl leading-relaxed text-slate-300 md:text-2xl">
        Computer Science Engineering Student <span className="text-cyan-300">·</span> Aspiring Software Developer
      </motion.p>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-4 max-w-xl text-base text-slate-400">
        Exploring software development, problem-solving and building practical applications through code.
      </motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
        <a href="#Projects" className="rounded-full border border-cyan-300 bg-cyan-300 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-200">Explore Projects</a>
        <a href="/Ayyanar_N_Resume.docx" download className="rounded-full border border-cyan-300/60 px-6 py-3 font-semibold text-cyan-100 transition hover:bg-cyan-300/10">Download Resume</a>
      </motion.div>
    </div>
  );
}
