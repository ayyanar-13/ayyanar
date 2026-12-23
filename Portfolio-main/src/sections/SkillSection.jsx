const categories = [
  { title: "Programming Languages", skills: ["C", "C++", "Java", "Python"] },
  { title: "Web Technologies", skills: ["HTML", "CSS", "JavaScript"] },
  { title: "Core Computer Science", skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems"] },
  { title: "Coding Practice", skills: ["HackerRank"] },
];
export default function SkillSection({ onClose, isMobile }) {
  return <section id="Skills" className={`${isMobile ? "relative" : "absolute inset-0"} z-20 flex items-center px-5 py-24 md:px-12`}>
    <div className="relative w-full max-w-3xl rounded-3xl border border-cyan-300/20 bg-slate-950/85 p-7 text-white backdrop-blur-xl md:p-10">
      {!isMobile && onClose && <button onClick={onClose} className="absolute right-6 top-5 text-2xl text-slate-400 hover:text-cyan-300" aria-label="Close">×</button>}
      <p className="mb-2 text-xs font-bold uppercase tracking-[.3em] text-cyan-300">Technology systems / 03</p><h2 className="mb-7 text-3xl font-black md:text-4xl">Technical <span className="text-cyan-300">Skills</span></h2>
      <div className="space-y-6">{categories.map((category) => <div key={category.title}><h3 className="mb-3 font-bold text-cyan-200">{category.title}</h3><div className="flex flex-wrap gap-2">{category.skills.map((skill) => <span key={skill} className="rounded-full border border-cyan-300/25 bg-cyan-300/[.07] px-4 py-2 text-sm text-slate-200">{skill}</span>)}</div></div>)}</div>
      <div className="mt-8 border-t border-white/10 pt-6"><h3 className="mb-3 font-bold text-cyan-200">Certifications & Achievements</h3><ul className="list-inside list-disc space-y-2 text-sm leading-6 text-slate-300"><li>NPTEL – Problem Solving through Programming in C</li><li>NPTEL – Programming in Java</li><li>PALS – Autonomous Mobile Robots (AMRs)</li><li>RECCSAR – Python for Analytics: From Data to Insights</li><li>ALPHA – Database Management System</li><li>ISTE – National Level Competition (Compete 2 Level)</li><li>Secured First Mark at School</li></ul></div>
    </div>
  </section>;
}
