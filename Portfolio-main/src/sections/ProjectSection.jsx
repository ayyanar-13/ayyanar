const projects = [
  { number: "01", title: "CPU Scheduling Algorithm Simulator", category: "C++ · Operating Systems", description: "An academic project that demonstrates CPU scheduling concepts and simulates scheduling algorithms.", link: "https://github.com/ayyanar-13/os-project", linkText: "View GitHub repository" },
  { number: "02", title: "Notes Sharing Platform", category: "UI/UX Design", description: "A platform concept focused on uploading, downloading and organizing study materials for students." },
  { number: "03", title: "Student Management System", category: "Academic Project", description: "An academic application concept focused on managing student-related information." },
];
export default function ProjectsSection({ onClose, isMobile }) {
  return <section id="Projects" className={`${isMobile ? "relative" : "absolute inset-0"} z-20 flex items-center px-5 py-24 md:px-12`}>
    <div className="relative w-full max-w-4xl rounded-3xl border border-cyan-300/20 bg-slate-950/85 p-7 text-white backdrop-blur-xl md:p-10">
      {!isMobile && onClose && <button onClick={onClose} className="absolute right-6 top-5 text-2xl text-slate-400 hover:text-cyan-300" aria-label="Close">×</button>}
      <p className="mb-2 text-xs font-bold uppercase tracking-[.3em] text-cyan-300">Mission log / 02</p><h2 className="mb-7 text-3xl font-black md:text-4xl">Selected <span className="text-cyan-300">Projects</span></h2>
      <div className="grid gap-4 md:grid-cols-3">{projects.map((project) => <article key={project.number} className="rounded-2xl border border-cyan-300/15 bg-white/[.04] p-5 transition hover:-translate-y-1 hover:border-cyan-300/50">
        <p className="mb-5 text-sm font-bold tracking-widest text-cyan-300">PROJECT {project.number}</p><h3 className="text-xl font-bold">{project.title}</h3><p className="mt-2 text-xs font-semibold uppercase tracking-wider text-cyan-200/70">{project.category}</p><p className="mt-4 text-sm leading-6 text-slate-400">{project.description}</p>
        {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm font-bold text-cyan-300 hover:text-cyan-100">{project.linkText} ↗</a>}
      </article>)}</div>
    </div>
  </section>;
}
