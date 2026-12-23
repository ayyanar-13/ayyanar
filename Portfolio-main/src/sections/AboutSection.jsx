export default function AboutSection({ onClose, isMobile }) {
  return <section id="About" className={`${isMobile ? "relative" : "absolute inset-0"} z-20 flex items-center px-5 py-24 md:px-12`}>
    <div className="relative w-full max-w-2xl rounded-3xl border border-cyan-300/20 bg-slate-950/80 p-7 text-white shadow-2xl shadow-cyan-950/40 backdrop-blur-xl md:p-10">
      {!isMobile && onClose && <button onClick={onClose} className="absolute right-6 top-5 text-2xl text-slate-400 hover:text-cyan-300" aria-label="Close">×</button>}
      <p className="mb-2 text-xs font-bold uppercase tracking-[.3em] text-cyan-300">Profile / 01</p>
      <h2 className="mb-5 text-3xl font-black md:text-4xl">About <span className="text-cyan-300">Me</span></h2>
      <p className="leading-8 text-slate-300">I'm Ayyanar N, a second-year B.E. Computer Science and Engineering student at Ramco Institute of Technology. I have a foundation in C, C++, Java and Python, along with Data Structures and Algorithms, Object-Oriented Programming, DBMS and Operating Systems.</p>
      <p className="mt-4 leading-8 text-slate-300">I enjoy solving programming problems and developing practical applications. I'm continuously learning and strengthening my software development skills.</p>
      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-cyan-300/15 bg-cyan-300/5 p-4"><b className="text-2xl text-cyan-300">7.53</b><p className="mt-1 text-xs text-slate-400">CGPA / 10</p></div>
        <div className="rounded-xl border border-cyan-300/15 bg-cyan-300/5 p-4"><b className="text-2xl text-cyan-300">2nd</b><p className="mt-1 text-xs text-slate-400">Year student</p></div>
        <div className="col-span-2 rounded-xl border border-cyan-300/15 bg-cyan-300/5 p-4 sm:col-span-1"><b className="text-2xl text-cyan-300">2</b><p className="mt-1 text-xs text-slate-400">NPTEL courses</p></div>
      </div>
      <a href="/Ayyanar_N_Resume.docx" download className="mt-7 inline-flex rounded-full bg-cyan-300 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-200">Download My Resume ↗</a>
    </div>
  </section>;
}
