import { useState } from 'react';
import { Box, Monitor, ScanLine, Watch } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectCoverProps {
  project: ProjectItem;
  className?: string;
}

const THEME_CONFIG: Record<
  ProjectItem['theme'],
  { gradient: string; glow: string; badgeBorder: string; accentText: string }
> = {
  emerald: {
    gradient: 'from-[#064e3b] via-[#071511] to-[#020202]',
    glow: 'from-emerald-500/20 via-transparent to-transparent',
    badgeBorder: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-200',
    accentText: 'text-emerald-400',
  },
  teal: {
    gradient: 'from-[#042f2e] via-[#05110f] to-[#020202]',
    glow: 'from-teal-500/20 via-transparent to-transparent',
    badgeBorder: 'border-teal-500/30 bg-teal-500/15 text-teal-200',
    accentText: 'text-teal-400',
  },
  green: {
    gradient: 'from-[#052e16] via-[#06130c] to-[#020202]',
    glow: 'from-green-500/20 via-transparent to-transparent',
    badgeBorder: 'border-green-500/30 bg-green-500/15 text-green-200',
    accentText: 'text-green-400',
  },
};

export function ProjectCover({ project, className = '' }: ProjectCoverProps) {
  const [imgError, setImgError] = useState(false);
  const config = THEME_CONFIG[project.theme];

  return (
    <div
      className={`relative w-full rounded-[24px] overflow-hidden bg-gradient-to-br ${config.gradient} flex items-center justify-center ${className}`}
    >
      {!imgError ? (
        <>
          <img
            src={project.coverImage}
            alt={`${project.title} preview`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover ${
              project.id === 'freshlyze' ? 'object-top' : 'object-center'
            } transform group-hover:scale-[1.03] transition-transform duration-500`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15 pointer-events-none" />
        </>
      ) : (
        <>
          <div
            className={`absolute inset-0 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] ${config.glow} opacity-75`}
          />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)]" />
          <div className="relative z-10 flex flex-col items-center justify-center gap-3 px-6 text-center transform group-hover:scale-[1.03] transition-transform duration-500">
            {project.id === 'faunadex' ? (
              <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 backdrop-blur-sm shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <Box size={34} strokeWidth={1.5} className="text-emerald-300" />
              </div>
            ) : project.id === 'bandby' ? (
              <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl border border-teal-400/30 bg-teal-500/10 backdrop-blur-sm shadow-[0_0_25px_rgba(20,184,166,0.2)]">
                <Watch size={28} strokeWidth={1.5} className="text-teal-300" />
              </div>
            ) : project.id === 'freshlyze' ? (
              <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 backdrop-blur-sm shadow-[0_0_25px_rgba(16,185,129,0.2)]">
                <ScanLine size={28} strokeWidth={1.5} className="text-emerald-300" />
              </div>
            ) : (
              <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl border border-green-400/30 bg-green-500/10 backdrop-blur-sm shadow-[0_0_25px_rgba(34,197,94,0.2)]">
                <Monitor size={28} strokeWidth={1.5} className="text-green-300" />
              </div>
            )}
            <div>
              <p className="text-white font-semibold text-lg tracking-tight">{project.title}</p>
              <p className={`text-xs font-mono mt-0.5 ${config.accentText}`}>
                {project.meta.platform}
              </p>
            </div>
          </div>
        </>
      )}

      {project.featured && (
        <span
          className={`absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border backdrop-blur-md text-[10px] font-bold tracking-wider uppercase ${config.badgeBorder}`}
        >
          Featured AR Project
        </span>
      )}
    </div>
  );
}
