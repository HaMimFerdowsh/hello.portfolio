import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Info,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import RubiksCubeHero from './components/RubiksCubeHero';
import TypingLine from './components/TypingLine';
import ProjectModal from './components/ProjectModal';
import { GitHubMark, LinkedInMark, SkillIcon } from './components/SkillIcons';
import {
  PROFILE,
  PROJECTS,
  SKILL_COLUMNS,
  STATS,
} from './data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Smooth scroll reveal observer
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal-block');
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#0F1115] font-sans text-slate-100">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0F1115]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#hero"
            className="font-sans text-lg font-bold tracking-tight text-[#F5B83D] transition hover:opacity-90"
          >
            {PROFILE.brand}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-sm font-medium text-slate-300 transition hover:text-[#F5B83D]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#161A22] text-slate-200 transition hover:border-[#F5B83D]/50 md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            className="border-t border-white/5 bg-[#161A22] px-4 py-4 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 font-sans text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-[#F5B83D]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section
          id="hero"
          className="relative mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:gap-10">
            {/* Left Column: Intro + Typing Line + CTAs */}
            <div>
              <p className="font-mono text-xs uppercase leading-relaxed tracking-[0.16em] text-slate-400">
                // full stack developer · eee · daffodil international university
              </p>

              <h1 className="mt-3 font-sans text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                Hey, I&apos;m{' '}
                <span className="text-[#F5B83D]">{PROFILE.name}</span>
              </h1>

              <p className="mt-3 font-sans text-lg font-medium leading-snug text-slate-200 sm:text-xl">
                {PROFILE.role}
              </p>

              <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-slate-400 sm:text-base">
                {PROFILE.intro}
              </p>

              {/* Monospace Typing Line */}
              <div className="mt-5">
                <TypingLine lines={PROFILE.typingLines} />
              </div>

              {/* Hero Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E8890C] px-6 py-3 font-sans text-sm font-semibold text-white shadow-[0_8px_24px_rgba(232,137,12,0.28)] transition hover:bg-[#f29518] active:scale-[0.99]"
                >
                  <span>Hire Me</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={PROFILE.cvUrl}
                  download="Md_Ha-Mim_Ferdowsh_CV.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#161A22] px-6 py-3 font-sans text-sm font-medium text-slate-200 transition hover:border-[#F5B83D]/60 hover:text-[#F5B83D]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            {/* Right Column: Interactive 3x3x3 Halftone Rubik's Cube */}
            <div className="flex items-center justify-center">
              <RubiksCubeHero className="w-full p-2 sm:p-4" />
            </div>
          </div>

          {/* STATS BAR UNDER HERO */}
          <div className="reveal-block mt-12 rounded-2xl border border-white/10 bg-[#161A22] px-6 py-7 shadow-xl sm:px-10">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-sans text-3xl font-bold tracking-tight text-[#F5B83D] sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 font-sans text-xs font-medium leading-snug text-white sm:text-sm">
                    {stat.label}
                  </p>
                  {stat.sub && (
                    <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                      {stat.sub}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section
          id="projects"
          className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
          aria-labelledby="projects-heading"
        >
          <div className="reveal-block flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                // selected work
              </span>
              <h2
                id="projects-heading"
                className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#F5B83D] sm:text-4xl"
              >
                Featured Projects
              </h2>
            </div>
            <p className="max-w-md font-sans text-sm text-slate-400">
              Live deployed applications across FastAPI, React, LangGraph AI
              agents, and real-time interfaces. Click any project for full
              architecture details.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="reveal-block group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#161A22] transition duration-300 hover:border-[#F5B83D]/45"
              >
                {/* Screenshot Frame */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative block aspect-[2/1] w-full shrink-0 overflow-hidden border-b border-white/10 bg-[#0F1115] text-left focus:outline-none"
                  aria-label={`Inspect ${project.title} details`}
                >
                  <img
                    src={project.screenshot}
                    alt={`${project.title} screenshot`}
                    loading="eager"
                    className="block h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />

                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#0F1115]/90 px-2.5 py-1 font-mono text-[11px] text-slate-200 opacity-0 backdrop-blur transition group-hover:opacity-100">
                    <Info className="h-3 w-3 text-[#F5B83D]" />
                    Details
                  </span>
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5B83D]">
                    {project.subtitle}
                  </span>
                  <h3 className="mt-1 font-sans text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>

                  {/* Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-[#0F1115] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Card Links */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#E8890C] px-3.5 py-2 font-sans text-xs font-semibold text-white transition hover:bg-[#f29518]"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    {project.sources.map((src) => (
                      <a
                        key={src.url}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0F1115] px-3 py-2 font-sans text-xs font-medium text-slate-300 transition hover:border-[#F5B83D]/50 hover:text-white"
                      >
                        <GitHubMark className="h-3.5 w-3.5" />
                        <span>{src.label}</span>
                      </a>
                    ))}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="ml-auto inline-flex items-center gap-1 font-mono text-xs text-[#F5B83D] transition hover:underline"
                    >
                      <span>Specs</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ABOUT SECTION (WITH PORTRAIT) */}
        <section
          id="about"
          className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
          aria-labelledby="about-heading"
        >
          <div className="reveal-block grid items-center gap-10 rounded-2xl border border-white/10 bg-[#161A22] p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr]">
            {/* Portrait Image */}
            <div className="relative mx-auto w-full max-w-sm">
              <div
                className="absolute -inset-2 rounded-2xl border border-[#F5B83D]/30"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0F1115]">
                <img
                  src={PROFILE.portraitUrl}
                  alt="Portrait of Md. Ha-Mim Ferdowsh"
                  className="aspect-[4/4.6] w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Bio & Education Details */}
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                // about me
              </span>
              <h2
                id="about-heading"
                className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#F5B83D] sm:text-4xl"
              >
                Hardware Mindset, Full Stack Craft
              </h2>

              <p className="mt-5 font-sans text-sm leading-relaxed text-slate-300 sm:text-base">
                I&apos;m pursuing a B.Sc. in Electrical &amp; Electronic
                Engineering at Daffodil International University while building
                and deploying full stack web applications. Understanding both
                electronics and software pushes me to care about clean data
                flow, predictable APIs, and interfaces that feel effortless to
                use.
              </p>

              <p className="mt-4 font-sans text-sm leading-relaxed text-slate-400 sm:text-base">
                Recently, I&apos;ve shipped tools ranging from bilingual
                code-review assistants in FastAPI and React to multi-agent
                predictive maintenance dashboards powered by WebSockets and RAG.
              </p>

              <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    University
                  </dt>
                  <dd className="mt-1 font-sans text-sm font-medium text-white">
                    Daffodil International University (EEE)
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Focus
                  </dt>
                  <dd className="mt-1 font-sans text-sm font-medium text-white">
                    FastAPI · React · PostgreSQL · AI Tools
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Email
                  </dt>
                  <dd className="mt-1 font-mono text-xs text-slate-300">
                    {PROFILE.email}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Availability
                  </dt>
                  <dd className="mt-1 font-sans text-sm font-medium text-emerald-400">
                    Open for Full Stack roles &amp; projects
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION (4 columns, icon on every skill row) */}
        <section
          id="skills"
          className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
          aria-labelledby="skills-heading"
        >
          <div className="reveal-block text-center">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
              // technical stack
            </span>
            <h2
              id="skills-heading"
              className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#F5B83D] sm:text-4xl"
            >
              Skills &amp; Technologies
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_COLUMNS.map((col) => (
              <div
                key={col.category}
                className="reveal-block rounded-2xl border border-white/10 bg-[#161A22] p-6"
              >
                <h3 className="border-b border-white/10 pb-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F5B83D]">
                  {col.category}
                </h3>

                <ul className="mt-5 space-y-3.5">
                  {col.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="group flex items-center gap-3 font-sans text-sm font-medium text-slate-300 transition-colors hover:text-white"
                    >
                      <SkillIcon iconKey={skill.iconKey} />
                      <span>{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 lg:px-8"
          aria-labelledby="contact-heading"
        >
          <div className="reveal-block rounded-2xl border border-white/10 bg-[#161A22] px-6 py-12 text-center sm:px-12 sm:py-16">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5B83D]">
              // get in touch
            </span>
            <h2
              id="contact-heading"
              className="mx-auto mt-3 max-w-2xl font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Got a product or API to build? Let&apos;s talk.
            </h2>
            <p className="mx-auto mt-4 max-w-lg font-sans text-sm text-slate-400 sm:text-base">
              Available for full stack development work, backend architecture,
              and collaborative engineering builds.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#E8890C] px-6 py-3 font-sans text-sm font-semibold text-white shadow-[0_8px_24px_rgba(232,137,12,0.28)] transition hover:bg-[#f29518]"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-[#0F1115] px-5 py-3 font-mono text-xs text-slate-200 transition hover:border-[#F5B83D]/50 sm:text-sm"
              >
                <span>{PROFILE.email}</span>
                {copiedEmail ? (
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded bg-white/5 px-2 py-0.5 text-xs text-slate-400">
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </span>
                )}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 font-mono text-xs transition hover:text-[#F5B83D]"
              >
                <Phone className="h-4 w-4" />
                <span>{PROFILE.phone}</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm transition hover:text-[#F5B83D]"
              >
                <GitHubMark className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm transition hover:text-[#F5B83D]"
              >
                <LinkedInMark className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-[#0F1115] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-slate-500">
            © 2026 {PROFILE.name}
          </p>
          <a
            href="#hero"
            className="font-mono text-xs text-slate-400 transition hover:text-[#F5B83D]"
          >
            Back to top ↑
          </a>
        </div>
      </footer>

      {/* PROJECT DETAILS MODAL */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
