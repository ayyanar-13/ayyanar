import { FaGithub, FaEnvelope, FaLinkedin } from "react-icons/fa";
export default function ContactSection({ onClose, isMobile }) {
  return <section id="Contact" className={`${isMobile ? "relative" : "absolute inset-0"} z-20 flex items-center px-5 py-24 md:px-12`}>
    <div className="relative w-full max-w-xl rounded-3xl border border-cyan-300/20 bg-slate-950/85 p-7 text-white backdrop-blur-xl md:p-10">
      {!isMobile && onClose && <button onClick={onClose} className="absolute right-6 top-5 text-2xl text-slate-400 hover:text-cyan-300" aria-label="Close">×</button>}
      <p className="mb-2 text-xs font-bold uppercase tracking-[.3em] text-cyan-300">Establish connection / 04</p><h2 className="mb-4 text-3xl font-black md:text-4xl">Let's <span className="text-cyan-300">Connect</span></h2>
      <p className="leading-7 text-slate-300">I'm interested in learning, collaborating and exploring opportunities in software development. Feel free to reach out.</p>
      <a href="mailto:neerathilingamayyanar@gmail.com" className="mt-7 flex items-center gap-3 rounded-xl border border-cyan-300/20 bg-cyan-300/[.06] p-4 text-cyan-100 transition hover:bg-cyan-300/10"><FaEnvelope className="text-xl"/><span className="break-all">neerathilingamayyanar@gmail.com</span></a>
      <a href="https://github.com/ayyanar-13" target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-3 rounded-xl border border-cyan-300/20 bg-cyan-300/[.06] p-4 text-cyan-100 transition hover:bg-cyan-300/10"><FaGithub className="text-xl"/>GitHub Profile ↗</a>
      <a href="https://www.linkedin.com/in/ayyanar-neerathilingam-9825b13a8" target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-3 rounded-xl border border-cyan-300/20 bg-cyan-300/[.06] p-4 text-cyan-100 transition hover:bg-cyan-300/10"><FaLinkedin className="text-xl"/>LinkedIn Profile ↗</a>
      <p className="mt-8 text-xs text-slate-500">© {new Date().getFullYear()} Ayyanar N. Designed among the stars.</p>
    </div>
  </section>;
}
