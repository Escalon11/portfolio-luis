import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  Mail,
  Rocket,
  Settings,
  SquareCode,
} from 'lucide-react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Navbar } from './components/Navbar';
import { ProjectCover } from './components/ProjectCover';
import { PrototypeDropdown } from './components/PrototypeDropdown';
import { UnicornBackground } from './components/UnicornBackground';
import { PORTFOLIO, type ProjectItem, type TechCategory } from './data/portfolioData';

function SocialIcon({ label, size = 16 }: { label: string; size?: number }) {
  if (label === 'Instagram') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (label === 'WhatsApp') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function TechIcon({ type }: { type: TechCategory['icon'] }) {
  switch (type) {
    case 'code':
      return <SquareCode size={20} strokeWidth={1.75} />;
    case 'globe':
      return <Globe size={20} strokeWidth={1.75} />;
    case 'ai':
      return <Cpu size={20} strokeWidth={1.75} />;
    case 'tools':
      return <Settings size={20} strokeWidth={1.75} />;
  }
}

const TECH_ACCENT_CLASSES: Record<
  TechCategory['accent'],
  { hoverBorder: string; iconWrap: string; dot: string }
> = {
  fuchsia: {
    hoverBorder: 'hover:border-emerald-500/30',
    iconWrap: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    dot: 'bg-emerald-500',
  },
  blue: {
    hoverBorder: 'hover:border-teal-500/30',
    iconWrap: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
    dot: 'bg-teal-500',
  },
  pink: {
    hoverBorder: 'hover:border-green-500/30',
    iconWrap: 'bg-green-500/10 text-green-400 border-green-500/20',
    dot: 'bg-green-500',
  },
  emerald: {
    hoverBorder: 'hover:border-lime-500/30',
    iconWrap: 'bg-lime-500/10 text-lime-400 border-lime-500/20',
    dot: 'bg-lime-500',
  },
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [profileImgError, setProfileImgError] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden text-neutral-400 font-sans relative selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* ANIMATED BACKGROUND — Green WebGL (UnicornStudio) */}
      <UnicornBackground />

      {/* Background Grid & Ambient Light */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-grid h-full w-full" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* NAVIGATION */}
      <Navbar />

      <main className="z-10 max-w-5xl mr-auto ml-auto pt-32 pr-6 pb-20 pl-6 relative">
        {/* HERO SECTION */}
        <section className="min-h-[80vh] flex items-center mb-8 relative">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-full">
            {/* Left: Text */}
            <div className="flex-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-neutral-800 bg-neutral-900/60 text-xs text-neutral-400 font-medium mb-8 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600" />
                </span>
                {PORTFOLIO.availabilityBadge}
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-[1.05] tracking-tight mb-6">
                {PORTFOLIO.heroHeadlineBefore}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                  {PORTFOLIO.heroHeadlineAccent}
                </span>
                {PORTFOLIO.heroHeadlineAfter}
              </h1>
              <p className="text-neutral-400 text-lg leading-relaxed mb-10 max-w-xl">
                {PORTFOLIO.heroDescription}
              </p>
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-neutral-950 rounded-full font-semibold text-sm hover:bg-neutral-200 transition-all duration-300 shadow-lg shadow-white/10 whitespace-nowrap"
                  >
                    View Portfolio
                    <ArrowRight size={16} strokeWidth={2} />
                  </a>
                  <a
                    href={PORTFOLIO.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/cv inline-flex items-center gap-2 px-6 py-3 rounded-full border border-emerald-500/35 bg-emerald-500/10 text-emerald-200 font-semibold text-sm hover:bg-emerald-500/20 hover:border-emerald-400/60 hover:text-white transition-all duration-300 backdrop-blur-sm whitespace-nowrap"
                  >
                    <span>Resume</span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={2}
                      className="group-hover/cv:translate-x-0.5 group-hover/cv:-translate-y-0.5 transition-transform"
                    />
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${PORTFOLIO.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-neutral-800 bg-neutral-900/40 text-neutral-300 rounded-full font-medium text-xs sm:text-sm hover:border-emerald-500/50 hover:text-white hover:bg-emerald-500/10 transition-all duration-300 backdrop-blur-sm whitespace-nowrap"
                  >
                    <Mail size={15} strokeWidth={1.9} />
                    <span>Email Me</span>
                  </a>
                  {PORTFOLIO.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-neutral-800 bg-neutral-900/40 text-neutral-300 rounded-full font-medium text-xs sm:text-sm hover:border-emerald-500/50 hover:text-white hover:bg-emerald-500/10 transition-all duration-300 backdrop-blur-sm whitespace-nowrap"
                    >
                      <SocialIcon label={social.label} size={15} />
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Profile Card */}
            <div className="relative flex-shrink-0">
              <div className="relative w-[280px] rounded-[24px] overflow-hidden border border-white/10 bg-neutral-900/60 backdrop-blur-sm shadow-2xl shadow-emerald-500/10 p-4">
                {!profileImgError ? (
                  <img
                    src={PORTFOLIO.profileImage}
                    alt={`${PORTFOLIO.name} profile portrait`}
                    referrerPolicy="no-referrer"
                    onError={() => setProfileImgError(true)}
                    className="w-full rounded-[16px] object-cover object-top aspect-[3/4]"
                  />
                ) : (
                  <div className="w-full rounded-[16px] aspect-[3/4] bg-gradient-to-br from-emerald-900/80 via-neutral-900 to-teal-950/80 flex flex-col items-center justify-center border border-white/5">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-emerald-500/20">
                      {PORTFOLIO.initials}
                    </div>
                  </div>
                )}
                <div className="mt-3 px-1">
                  <p className="text-white font-semibold text-sm">{PORTFOLIO.name}</p>
                  <p className="text-neutral-400 text-xs">{PORTFOLIO.role}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SELECTED PROJECTS */}
        <section className="mb-32 scroll-mt-28" id="projects">
          <div className="flex items-end justify-between mb-10">
            <h2 className="text-xl font-semibold text-neutral-100 tracking-tight flex items-center gap-2">
              <Rocket size={20} strokeWidth={1.5} className="text-emerald-400" />
              Selected Projects
            </h2>
            <button
              type="button"
              onClick={() => setSelectedProject(PORTFOLIO.projects[0])}
              className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors flex items-center gap-1.5 group cursor-pointer"
            >
              View Archive
              <ArrowUpRight
                size={14}
                strokeWidth={1.5}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PORTFOLIO.projects.map((project) => {
              const isWide = Boolean(project.featured || project.fullWidth);
              const externalUrl = project.liveDemoUrl || project.prototypeUrl;
              const externalLabel = project.liveDemoUrl ? 'Live Demo' : 'Open Prototype';

              return (
                <div
                  key={project.id}
                  className={`group hover:border-white/10 transition-all duration-300 bg-[#121212] border-white/5 border rounded-[32px] p-2.5 relative shadow-2xl flex flex-col ${
                    isWide ? 'md:col-span-2' : ''
                  }`}
                >
                  <ProjectCover
                    project={project}
                    className={isWide ? 'aspect-[16/10] md:aspect-[21/9]' : 'aspect-[16/11]'}
                  />

                  <div className="px-3 pt-5 pb-3 flex flex-col gap-4 flex-1 justify-between">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between w-full gap-3">
                      <div className={isWide ? 'max-w-2xl' : ''}>
                        <h3 className="text-lg font-medium text-white mb-1 tracking-tight">
                          {project.title}
                        </h3>
                        <p className="text-sm text-neutral-500 font-medium leading-relaxed">
                          {project.subtitle}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 shrink-0">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-bold tracking-wider text-neutral-400 bg-white/[0.06] border border-white/[0.05] px-2.5 py-1.5 rounded-md uppercase whitespace-nowrap"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div
                      className={`flex gap-2.5 ${
                        externalUrl || (project.prototypeLinks && project.prototypeLinks.length > 1)
                          ? 'flex-col sm:flex-row'
                          : 'flex-col'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className={`group/btn flex items-center justify-center gap-2 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/10 text-neutral-300 hover:text-white transition-all px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer ${
                          externalUrl || (project.prototypeLinks && project.prototypeLinks.length > 1)
                            ? 'sm:flex-1'
                            : 'w-full'
                        }`}
                      >
                        View Case Study
                        <ArrowRight
                          size={16}
                          strokeWidth={1.5}
                          className="text-neutral-500 group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-transform"
                        />
                      </button>

                      {project.prototypeLinks && project.prototypeLinks.length > 1 ? (
                        <PrototypeDropdown links={project.prototypeLinks} />
                      ) : (
                        externalUrl && (
                          <a
                            href={externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/ext flex items-center justify-center gap-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 hover:border-emerald-500/40 text-emerald-300 hover:text-emerald-200 transition-all px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap"
                          >
                            {externalLabel}
                            <ArrowUpRight
                              size={15}
                              strokeWidth={1.75}
                              className="group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5 transition-transform"
                            />
                          </a>
                        )
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section
          className="mb-32 relative p-8 md:p-12 rounded-[32px] border border-white/5 bg-neutral-900/20 backdrop-blur-md overflow-hidden shadow-2xl scroll-mt-28"
          id="experiences"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />
          <h2 className="relative flex items-center gap-3 text-xl font-medium text-neutral-100 tracking-tight mb-10">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Briefcase size={16} strokeWidth={1.75} />
            </div>
            Experiences
          </h2>
          <div className="relative pl-8 border-l border-neutral-800 space-y-12 ml-3">
            {PORTFOLIO.experiences.map((exp) => {
              const isPrimary = exp.accent === 'violet';
              return (
                <div key={exp.id} className="relative group">
                  <div
                    className={`absolute -left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-[3px] border-neutral-950 bg-neutral-800 transition-all duration-300 shadow-[0_0_0_4px_rgba(23,23,23,1)] z-10 ${
                      isPrimary
                        ? 'group-hover:bg-emerald-500 group-hover:shadow-[0_0_0_4px_rgba(16,185,129,0.2)]'
                        : 'group-hover:bg-teal-500 group-hover:shadow-[0_0_0_4px_rgba(20,184,166,0.2)]'
                    }`}
                  />
                  <div className="flex flex-col sm:flex-row sm:items-center mb-2 justify-between gap-2">
                    <h3
                      className={`text-base font-medium text-neutral-200 transition-colors ${
                        isPrimary ? 'group-hover:text-emerald-300' : 'group-hover:text-teal-300'
                      }`}
                    >
                      {exp.role}
                    </h3>
                    <span className="text-xs text-neutral-500 font-mono bg-neutral-950/50 px-2 py-1 rounded border border-neutral-800/50 self-start sm:self-auto whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                  <div className="text-sm text-neutral-400 mb-3 font-medium">{exp.company}</div>
                  {exp.bullets && exp.bullets.length > 0 ? (
                    <ul className="space-y-2 text-sm text-neutral-500 leading-relaxed max-w-2xl group-hover:text-neutral-400 transition-colors list-disc pl-4 marker:text-emerald-500/70">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : (
                    exp.description && (
                      <p className="text-sm text-neutral-500 leading-relaxed max-w-2xl group-hover:text-neutral-400 transition-colors">
                        {exp.description}
                      </p>
                    )
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section
          className="mb-32 relative p-8 md:p-12 rounded-[32px] border border-white/5 bg-neutral-900/20 backdrop-blur-md overflow-hidden shadow-2xl scroll-mt-28"
          id="education"
        >
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
          <h2 className="relative flex items-center gap-3 text-xl font-medium text-neutral-100 tracking-tight mb-10">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400">
              <GraduationCap size={16} strokeWidth={2} />
            </div>
            Education
          </h2>
          <div className="relative pl-8 border-l border-neutral-800 space-y-12 ml-3">
            {PORTFOLIO.education.map((edu) => (
              <div key={edu.id} className="relative group">
                <div className="absolute -left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-[3px] border-neutral-950 bg-neutral-800 group-hover:bg-teal-500 transition-all duration-300 shadow-[0_0_0_4px_rgba(23,23,23,1)] z-10 group-hover:shadow-[0_0_0_4px_rgba(20,184,166,0.2)]" />
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-1">
                  <div>
                    <h3 className="text-base font-medium text-neutral-200 group-hover:text-teal-300 transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-neutral-400 mt-1">{edu.institution}</p>
                  </div>
                  <span className="text-xs font-mono text-neutral-500 bg-neutral-950/50 px-2 py-1 rounded border border-neutral-800/50 whitespace-nowrap self-start shrink-0">
                    {edu.period}
                  </span>
                </div>
                {edu.description && (
                  <p className="text-sm text-neutral-500 leading-relaxed mt-3 max-w-2xl group-hover:text-neutral-400 transition-colors">
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* TECH STACK SECTION */}
        <section className="mb-32 relative scroll-mt-28" id="tech-stack">
          <div className="flex flex-col mb-10">
            <h2 className="text-xl font-semibold text-neutral-100 tracking-tight flex items-center gap-2">
              <Code2 size={20} strokeWidth={1.5} className="text-emerald-400" />
              Technical Arsenal
            </h2>
            <p className="text-neutral-500 mt-2 text-sm ml-7">
              Tools and technologies I work with.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PORTFOLIO.techStack.map((cat) => {
              const accent = TECH_ACCENT_CLASSES[cat.accent];
              return (
                <div
                  key={cat.id}
                  className={`group p-6 rounded-2xl border border-neutral-800 bg-neutral-900/20 hover:bg-neutral-900/40 ${accent.hoverBorder} transition-all duration-300`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 border ${accent.iconWrap}`}
                  >
                    <TechIcon type={cat.icon} />
                  </div>
                  <h3 className={`text-neutral-200 font-medium ${cat.description ? 'mb-2' : 'mb-4'}`}>
                    {cat.title}
                  </h3>
                  {cat.description && (
                    <p className="text-xs text-neutral-500 mb-4 leading-relaxed">
                      {cat.description}
                    </p>
                  )}
                  <ul className="space-y-2.5">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-neutral-400">
                        <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* CONTACT / CTA SECTION */}
        <section
          id="contact"
          className="relative rounded-[40px] border border-neutral-800/50 p-1 md:p-1.5 bg-gradient-to-b from-neutral-800/50 to-neutral-950 overflow-hidden group hover:border-emerald-500/30 transition-all duration-500 shadow-2xl scroll-mt-28"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.15),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          <div className="relative bg-[#0A0A0A] rounded-[36px] overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)]" />
            <div className="relative z-10 px-8 py-16 md:p-20 flex flex-col items-center justify-center text-center">
              <div className="mb-8 animate-fade-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/5 border border-emerald-500/20 text-emerald-400 text-sm font-medium shadow-[0_0_20px_-5px_rgba(16,185,129,0.3)] backdrop-blur-md">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  <span>Open for Feb 2027 Internship</span>
                </div>
              </div>
              <h2 className="animate-fade-up delay-100 text-4xl md:text-6xl font-semibold text-white tracking-tight mb-6 max-w-2xl mx-auto leading-[1.1]">
                Open to{' '}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 animate-gradient-text font-bold bg-[length:200%_auto]">
                  internship
                </span>
                .
              </h2>
              <p className="animate-fade-up delay-200 text-neutral-400 text-lg md:text-xl leading-relaxed max-w-xl mx-auto mb-10">
                Happy to contribute across UI/UX, front-end, QA, interactive media, or wherever my
                skills fit best.
              </p>
              <div className="animate-fade-up delay-300 flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
                <a
                  href={`mailto:${PORTFOLIO.email}`}
                  className="group/btn w-full sm:w-auto relative flex items-center justify-center gap-3 bg-white text-neutral-950 px-7 py-4 rounded-2xl text-base font-bold hover:bg-neutral-200 transition-all shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_-10px_rgba(255,255,255,0.5)] hover:-translate-y-1 active:scale-95 duration-300 whitespace-nowrap"
                >
                  <Mail
                    size={20}
                    strokeWidth={1.75}
                    className="group-hover/btn:rotate-12 transition-transform duration-300"
                  />
                  <span>Email Me</span>
                </a>
                {PORTFOLIO.contactSocials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn w-full sm:w-auto flex items-center justify-center gap-2.5 bg-neutral-800/50 border border-neutral-700 text-neutral-200 px-6 py-4 rounded-2xl text-base font-semibold hover:bg-emerald-500/10 hover:text-white hover:border-emerald-500/50 transition-all hover:-translate-y-1 active:scale-95 backdrop-blur-md duration-300 whitespace-nowrap"
                  >
                    <SocialIcon label={social.label} size={20} />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-emerald-500/20 blur-[100px] pointer-events-none rounded-full mix-blend-screen" />
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-24 py-8 border-t border-neutral-800/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-2">
            <span className="font-medium text-neutral-400">{PORTFOLIO.name}</span>
            <span>&copy; {PORTFOLIO.year}</span>
          </div>
          <div className="flex items-center gap-6">
            {PORTFOLIO.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-neutral-300 transition-colors"
              >
                {social.label}
              </a>
            ))}
          </div>
        </footer>
      </main>

      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
