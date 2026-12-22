import React, { useState } from "react";
import {
  ArrowRight,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  X,
  Phone,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import {
  PERSONAL_INFO,
  SKILLS,
  EXPERIENCE,
  PROJECTS,
} from "./data/portfolioData";

const Github = ({ size = 16, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 16, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B1117] text-gray-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 overflow-x-hidden">
      {/* Subtle Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0B1117]/80 border-b border-gray-800/70">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a href="#" className="text-lg font-bold tracking-tight text-white">
            {PERSONAL_INFO.name}
            <span className="text-emerald-400">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <a href="#about" className="hover:text-emerald-400 transition">
              About
            </a>
            <a href="#projects" className="hover:text-emerald-400 transition">
              Projects
            </a>
            <a href="#skills" className="hover:text-emerald-400 transition">
              Skills
            </a>
            <a href="#experience" className="hover:text-emerald-400 transition">
              Experience
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#0B1117] font-semibold transition"
            >
              Contact Me
            </a>
          </nav>

          <button
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#111A23] border-b border-gray-800 px-6 py-4 space-y-3 text-sm">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1 text-gray-300 hover:text-emerald-400"
            >
              About
            </a>
            <a
              href="#projects"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1 text-gray-300 hover:text-emerald-400"
            >
              Projects
            </a>
            <a
              href="#skills"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1 text-gray-300 hover:text-emerald-400"
            >
              Skills
            </a>
            <a
              href="#experience"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1 text-gray-300 hover:text-emerald-400"
            >
              Experience
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-block mt-2 px-4 py-2 rounded-lg bg-emerald-500 text-[#0B1117] font-semibold"
            >
              Contact Me
            </a>
          </div>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* HERO SECTION */}
        <section
          id="about"
          className="pt-16 pb-20 lg:pt-24 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Work
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
                Hi, I'm {PERSONAL_INFO.name}
              </h1>
              <h2 className="text-xl sm:text-2xl font-medium text-amber-500/90">
                {PERSONAL_INFO.role}
              </h2>
            </div>

            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl">
              {PERSONAL_INFO.summary}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#0B1117] font-semibold transition shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
              >
                View Projects <ArrowRight size={18} />
              </a>
              <a
                href="/Aniket_Mandal_CV.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-gray-700 hover:border-emerald-500/60 bg-[#111A23] text-gray-200 font-medium transition hover:-translate-y-0.5"
              >
                Download CV <Download size={18} />
              </a>
            </div>
          </div>

          {/* Right HUD Circular Portrait */}
          <div className="lg:col-span-5 flex justify-center animate-fade-up">
            <div className="relative w-80 h-80 sm:w-[370px] sm:h-[370px] flex items-center justify-center">
              {/* Ambient Dual Glow (Emerald Left + Gold Right) */}
              <div className="absolute w-56 h-56 -left-2 rounded-full bg-emerald-500/25 blur-3xl animate-pulse" />
              <div className="absolute w-56 h-56 -right-2 rounded-full bg-amber-500/20 blur-3xl animate-pulse" />

              {/* Static HUD Outer SVG (Crosshairs, Brackets, Faint Lines) */}
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <defs>
                  <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#34D399" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#059669" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient id="goldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.95" />
                  </linearGradient>
                </defs>

                {/* Faint Outer Tech Circle */}
                <circle
                  cx="200"
                  cy="200"
                  r="172"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1"
                  opacity="0.45"
                />

                {/* Crosshair Axis Lines */}
                <line x1="200" y1="16" x2="200" y2="42" stroke="#64748B" strokeWidth="1.5" />
                <line x1="200" y1="358" x2="200" y2="384" stroke="#64748B" strokeWidth="1.5" />
                <line x1="16" y1="200" x2="42" y2="200" stroke="#64748B" strokeWidth="1.5" />
                <line x1="358" y1="200" x2="384" y2="200" stroke="#64748B" strokeWidth="1.5" />

                {/* Corner Viewfinder Brackets */}
                <path d="M58 84 V58 H84" fill="none" stroke="#64748B" strokeWidth="1.5" />
                <path d="M316 58 H342 V84" fill="none" stroke="#64748B" strokeWidth="1.5" />
                <path d="M58 316 V342 H84" fill="none" stroke="#64748B" strokeWidth="1.5" />
                <path d="M316 342 H342 V316" fill="none" stroke="#64748B" strokeWidth="1.5" />

                {/* Small HUD Callout Lines */}
                <path d="M88 308 L70 326 H52" fill="none" stroke="#64748B" strokeWidth="1" />
                <circle cx="88" cy="308" r="2.5" fill="#34D399" />
                <path d="M312 96 L330 78 H348" fill="none" stroke="#64748B" strokeWidth="1" />
                <circle cx="312" cy="96" r="2.5" fill="#FBBF24" />
              </svg>

              {/* Rotating Tick Ring */}
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 w-full h-full animate-spin-slow pointer-events-none"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="156"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="3"
                  strokeDasharray="2 10"
                  opacity="0.4"
                />
              </svg>

              {/* Counter-Rotating Thick Glowing Partial Arcs */}
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 w-full h-full animate-spin-reverse pointer-events-none drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"
              >
                {/* Emerald Left Arc */}
                <circle
                  cx="200"
                  cy="200"
                  r="142"
                  fill="none"
                  stroke="url(#emeraldGrad)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeDasharray="220 700"
                  strokeDashoffset="-120"
                />
                {/* Gold Right Arc */}
                <circle
                  cx="200"
                  cy="200"
                  r="142"
                  fill="none"
                  stroke="url(#goldGrad)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeDasharray="200 700"
                  strokeDashoffset="-560"
                />
                {/* Inner Crisp Thin Arcs */}
                <circle
                  cx="200"
                  cy="200"
                  r="128"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="1.5"
                  strokeDasharray="150 660"
                  strokeDashoffset="-40"
                  opacity="0.7"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="128"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  strokeDasharray="140 660"
                  strokeDashoffset="-420"
                  opacity="0.7"
                />
              </svg>

              {/* Portrait Container — balanced size with torso & blazer visible */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border border-white/10 shadow-2xl bg-[radial-gradient(circle_at_30%_30%,rgba(16,185,129,0.22),#0f172a_65%,rgba(217,119,6,0.22))] flex items-end justify-center">
                <img
                  src="/profile.png"
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-contain object-bottom scale-110 pt-1"
                />
              </div>

              {/* Floating Glass Badge — Top Right */}
              <div className="absolute top-12 -right-2 sm:-right-4 px-3.5 py-1.5 rounded-full backdrop-blur-md bg-[#111A23]/80 border border-white/15 shadow-xl flex items-center gap-2 text-[11px] font-semibold tracking-wide text-gray-100 animate-float">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
                BACKEND DEVELOPER
              </div>

              {/* Floating Glass Pill — Bottom */}
              <div className="absolute bottom-7 px-4 py-1.5 rounded-full backdrop-blur-md bg-[#111A23]/80 border border-white/15 shadow-xl text-xs font-medium text-gray-200 whitespace-nowrap animate-float-delayed">
                Java · Spring Boot
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS SECTION */}
        <section id="projects" className="py-16 border-t border-gray-800/70">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Featured Projects
            </h2>
            <span className="h-0.5 w-8 bg-emerald-400 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, idx) => (
              <div
                key={idx}
                className="group flex flex-col justify-between p-6 rounded-2xl bg-[#111A23] border border-gray-800 hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-1.5 shadow-lg hover:shadow-emerald-500/10"
              >
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 mb-4">
                    {project.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm text-gray-400 leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center gap-5 pt-4 border-t border-gray-800/80 text-sm font-medium">
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition"
                    >
                      Live Demo <ExternalLink size={15} />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-gray-300 hover:text-white transition"
                    >
                      <Github size={15} /> GitHub
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-16 border-t border-gray-800/70">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Technical Skills
            </h2>
            <span className="h-0.5 w-8 bg-emerald-400 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILLS.map((group, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-[#111A23] border border-gray-800 hover:border-gray-700 transition"
              >
                <h3 className="text-sm font-semibold text-amber-500 mb-3">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md text-xs bg-[#0B1117] text-gray-300 border border-gray-800 hover:border-emerald-500/40 hover:text-emerald-300 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION */}
        <section id="experience" className="py-16 border-t border-gray-800/70">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Experience & Education
            </h2>
            <span className="h-0.5 w-8 bg-emerald-400 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-6">
              {EXPERIENCE.map((exp, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#111A23] border border-gray-800 hover:border-emerald-500/40 transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Briefcase size={16} className="text-emerald-400" />
                      {exp.role}
                    </h3>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-[#0B1117] text-emerald-400 border border-gray-800">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm text-amber-500/90 mb-3">
                    {exp.company} · {exp.location}
                  </p>
                  <ul className="list-disc list-inside space-y-1.5 text-sm text-gray-400">
                    {exp.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-[#111A23] border border-gray-800 sticky top-24">
                <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                  <GraduationCap size={20} className="text-emerald-400" />
                  Education
                </h3>
                <p className="font-semibold text-gray-100">
                  Bachelor of Computer Application (BCA)
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Kathmandu Model College, Bagbazar, Kathmandu
                </p>
                <span className="inline-block mt-3 text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  2021 – 2025
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-16 border-t border-gray-800/70">
          <div className="rounded-2xl bg-gradient-to-br from-[#111A23] to-[#0B1117] border border-gray-800 p-8 sm:p-10 text-center max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Let's Work Together
            </h2>
            <p className="text-gray-400 text-sm sm:text-base mb-8">
              Open to backend engineering roles, freelance API development, and
              full-stack collaborations.
            </p>

            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#0B1117] font-semibold transition"
              >
                <Mail size={16} /> {PERSONAL_INFO.email}
              </a>
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1117] border border-gray-700 hover:border-emerald-500/60 text-gray-200 transition"
              >
                <Phone size={16} /> {PERSONAL_INFO.phone}
              </a>
            </div>

            <div className="flex justify-center gap-6 mt-8 text-gray-400">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition flex items-center gap-1.5 text-sm"
              >
                <Github size={18} /> GitHub
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition flex items-center gap-1.5 text-sm"
              >
                <Linkedin size={18} /> LinkedIn
              </a>
              <span className="flex items-center gap-1.5 text-sm">
                <MapPin size={18} /> {PERSONAL_INFO.location}
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center text-xs text-gray-500 border-t border-gray-800/70">
        © {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with React &
        Tailwind CSS.
      </footer>
    </div>
  );
}
