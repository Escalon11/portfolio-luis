import { useState } from 'react';
import { PORTFOLIO } from '../data/portfolioData';

export function Navbar() {
  const [imgError, setImgError] = useState(false);

  return (
    <nav className="fixed z-50 bg-transparent top-0 right-0 left-0 px-4">
      <div className="flex shadow-black/50 transition-all duration-300 hover:border-white/20 bg-[#111111]/90 w-full max-w-3xl border-white/10 border rounded-full mt-4 mr-auto ml-auto pt-2 pr-2 pb-2 pl-5 shadow-2xl backdrop-blur-xl items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3 group shrink-0">
          {!imgError ? (
            <img
              src={PORTFOLIO.profileImage}
              alt={PORTFOLIO.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-9 h-9 rounded-full object-cover object-top ring-1 ring-emerald-500/40 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-[10px] font-bold shadow-lg shadow-emerald-500/20 group-hover:rotate-12 transition-transform duration-300">
              {PORTFOLIO.initials}
            </div>
          )}
          <span className="text-neutral-200 font-medium tracking-tight text-sm group-hover:text-white transition-colors whitespace-nowrap">
            {PORTFOLIO.name}
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
          <a href="#projects" className="hover:text-white transition-colors duration-200 whitespace-nowrap">
            Projects
          </a>
          <a href="#experiences" className="hover:text-white transition-colors duration-200 whitespace-nowrap">
            Experience
          </a>
          <a href="#education" className="hover:text-white transition-colors duration-200 whitespace-nowrap">
            Education
          </a>
          <a href="#tech-stack" className="hover:text-white transition-colors duration-200 whitespace-nowrap">
            Tech Stack
          </a>
        </div>

        <a
          href="#contact"
          className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-full hover:bg-neutral-200 transition-all duration-300 group shadow-lg shadow-white/5 shrink-0"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600" />
          </span>
          <span className="text-sm font-bold text-neutral-950 whitespace-nowrap">
            {PORTFOLIO.navAvailability}
          </span>
        </a>
      </div>
    </nav>
  );
}
