import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Image as ImageIcon, Play, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function GallerySlide({
  src,
  alt,
  index,
  theme,
  fit = 'cover',
}: {
  src: string;
  alt: string;
  index: number;
  theme: ProjectItem['theme'];
  fit?: 'cover' | 'contain';
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const bgGradient =
    theme === 'emerald'
      ? 'from-[#064e3b] via-[#071511] to-[#040a08]'
      : theme === 'teal'
      ? 'from-[#042f2e] via-[#061312] to-[#040a09]'
      : 'from-[#052e16] via-[#07140d] to-[#040a06]';

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${bgGradient} flex flex-col items-center justify-center gap-2 text-center px-6`}
      >
        <div className="w-12 h-12 rounded-2xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-emerald-400">
          <ImageIcon size={22} strokeWidth={1.5} />
        </div>
        <p className="text-sm font-medium text-neutral-200">Screen {index + 1}</p>
        <p className="text-xs font-mono text-neutral-500 max-w-xs truncate">{src}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full ${fit === 'contain' ? 'object-contain bg-neutral-950' : 'object-cover'}`}
    />
  );
}

function VideoBlock({ project }: { project: ProjectItem }) {
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setVideoError(false);
  }, [project.videoUrl]);

  if (!project.videoUrl) return null;

  if (project.videoType === 'embed') {
    return (
      <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-black">
        <iframe
          src={project.videoUrl}
          title={`${project.title} demo video`}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (videoError) {
    return (
      <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#064e3b]/80 via-[#081511] to-[#030706] flex flex-col items-center justify-center gap-3 text-center px-6">
        <div className="w-14 h-14 rounded-full border border-emerald-400/30 bg-emerald-500/15 flex items-center justify-center text-emerald-300 shadow-[0_0_25px_rgba(16,185,129,0.2)]">
          <Play size={22} className="ml-0.5" />
        </div>
        <div>
          <p className="text-sm font-medium text-neutral-100">{project.title} Demo Video</p>
          <p className="text-xs font-mono text-neutral-500 mt-1">{project.videoUrl}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-black">
      <video
        controls
        playsInline
        preload="metadata"
        src={project.videoUrl}
        poster={project.coverImage}
        onError={() => setVideoError(true)}
        className="w-full h-full object-contain bg-black"
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (!project.videoUrl && project.gallery.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveSlide((prev) => (prev + 1) % project.gallery.length);
        } else if (e.key === 'ArrowLeft') {
          setActiveSlide((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasVideo = Boolean(project.videoUrl);
  const gallery = project.gallery.length > 0 ? project.gallery : [project.coverImage];
  const activeCaption = project.galleryCaptions?.[activeSlide];
  const externalUrl = project.liveDemoUrl || project.prototypeUrl;
  const externalLabel = project.liveDemoUrl ? 'Live Demo' : 'Open Prototype';
  const showDesktopFrame = project.id === 'betterme' || project.id === 'freshlyze';
  const browserAddress =
    project.id === 'freshlyze'
      ? 'freshlyze.vercel.app'
      : 'betterme.concept · desktop-view';

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % gallery.length);
  };

  const glowClass =
    project.theme === 'teal'
      ? 'bg-teal-500/15'
      : project.theme === 'green'
      ? 'bg-green-500/15'
      : 'bg-emerald-500/15';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[28px] border border-white/10 bg-[#111111] shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[90px] pointer-events-none ${glowClass}`}
        />

        {/* Header */}
        <div className="relative flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
                {project.year}
              </span>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-bold tracking-wider text-neutral-400 bg-white/[0.06] border border-white/[0.06] px-2 py-0.5 rounded uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3
              id="case-study-title"
              className="text-2xl sm:text-3xl font-semibold text-white tracking-tight"
            >
              {project.title}
            </h3>
            <p className="text-sm text-neutral-400 mt-1">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center w-9 h-9 rounded-full border border-white/10 bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
            aria-label="Close case study"
          >
            <X size={18} />
          </button>
        </div>

        {/* 3-Column Metadata Row */}
        <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 p-4 rounded-2xl border border-white/5 bg-white/[0.02]">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">
              Role
            </p>
            <p className="text-sm font-semibold text-white mt-0.5">{project.meta.role}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">
              Type
            </p>
            <p className="text-sm font-semibold text-white mt-0.5">{project.meta.type}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">
              Platform
            </p>
            <p className="text-sm font-semibold text-white mt-0.5">{project.meta.platform}</p>
          </div>
        </div>

        {/* Media Section */}
        <div className="relative mb-6 space-y-4">
          {hasVideo ? (
            <>
              <VideoBlock project={project} />
              {gallery.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
                      Screenshots Gallery
                    </p>
                    <span className="text-[11px] font-mono text-neutral-500 tabular-nums">
                      {activeSlide + 1} / {gallery.length}
                    </span>
                  </div>
                  <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/10 bg-neutral-950">
                    <GallerySlide
                      src={gallery[activeSlide]}
                      alt={`${project.title} screenshot ${activeSlide + 1}`}
                      index={activeSlide}
                      theme={project.theme}
                      fit="contain"
                    />
                    {gallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={handlePrev}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
                          aria-label="Previous screenshot"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
                          aria-label="Next screenshot"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {gallery.map((imgSrc, idx) => (
                      <button
                        key={imgSrc}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`aspect-[16/9] rounded-xl overflow-hidden border bg-neutral-950 transition-all cursor-pointer ${
                          idx === activeSlide
                            ? 'border-emerald-400/70 ring-1 ring-emerald-500/40'
                            : 'border-white/10 opacity-70 hover:opacity-100'
                        }`}
                        aria-label={`View screenshot ${idx + 1}`}
                      >
                        <GallerySlide
                          src={imgSrc}
                          alt={`${project.title} screenshot thumbnail ${idx + 1}`}
                          index={idx}
                          theme={project.theme}
                          fit="cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-3">
              {showDesktopFrame ? (
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0b0f0d] shadow-xl">
                  {/* Minimal Desktop Browser Chrome */}
                  <div className="flex items-center gap-3 px-4 py-2.5 border-b border-white/10 bg-white/[0.03]">
                    <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                      <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                      <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                    </div>
                    <div className="flex-1 max-w-sm mx-auto px-3 py-1 rounded-md bg-black/40 border border-white/5 text-[11px] font-mono text-neutral-500 truncate text-center">
                      {browserAddress}
                    </div>
                    <span className="w-10 shrink-0 text-right text-[10px] font-mono text-neutral-500 tabular-nums">
                      {activeSlide + 1}/{gallery.length}
                    </span>
                  </div>
                  <div className="relative aspect-[16/10] w-full bg-neutral-950">
                    <GallerySlide
                      src={gallery[activeSlide]}
                      alt={activeCaption || `${project.title} desktop screen ${activeSlide + 1}`}
                      index={activeSlide}
                      theme={project.theme}
                      fit="contain"
                    />
                    {gallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={handlePrev}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
                          aria-label="Previous screen"
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
                          aria-label="Next screen"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10 bg-neutral-950">
                  <GallerySlide
                    src={gallery[activeSlide]}
                    alt={activeCaption || `${project.title} screen ${activeSlide + 1}`}
                    index={activeSlide}
                    theme={project.theme}
                    fit="contain"
                  />
                  {gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
                        aria-label="Previous screen"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
                        aria-label="Next screen"
                      >
                        <ChevronRight size={18} />
                      </button>
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/65 border border-white/10 text-[11px] font-mono text-neutral-200 backdrop-blur-md tabular-nums">
                        {activeSlide + 1} / {gallery.length}
                      </span>
                    </>
                  )}
                </div>
              )}

              {activeCaption && (
                <p className="text-xs text-neutral-400 text-center">{activeCaption}</p>
              )}

              {gallery.length > 1 && (
                <div
                  className={`grid gap-2.5 ${
                    gallery.length === 2
                      ? 'grid-cols-2'
                      : gallery.length === 4
                      ? 'grid-cols-2 sm:grid-cols-4'
                      : gallery.length === 5
                      ? 'grid-cols-2 sm:grid-cols-5'
                      : 'grid-cols-3'
                  }`}
                >
                  {gallery.map((imgSrc, idx) => {
                    const caption = project.galleryCaptions?.[idx];
                    return (
                      <button
                        key={imgSrc}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`flex flex-col text-left rounded-xl overflow-hidden border transition-all cursor-pointer ${
                          idx === activeSlide
                            ? 'border-emerald-400/70 ring-1 ring-emerald-500/40'
                            : 'border-white/10 opacity-70 hover:opacity-100'
                        }`}
                        aria-label={`View screen ${idx + 1}`}
                      >
                        <div className="aspect-[16/10] w-full bg-neutral-950 overflow-hidden">
                          <GallerySlide
                            src={imgSrc}
                            alt={caption || `${project.title} thumbnail ${idx + 1}`}
                            index={idx}
                            theme={project.theme}
                            fit="cover"
                          />
                        </div>
                        {caption && (
                          <span className="px-2.5 py-1.5 text-[11px] text-neutral-300 bg-white/[0.03] border-t border-white/5 truncate">
                            {caption}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Case Study Copy */}
        <div className="relative space-y-5 text-sm leading-relaxed text-neutral-400">
          <div>
            <h4 className="text-neutral-200 font-medium mb-1.5">Overview</h4>
            <p>{project.overview}</p>
          </div>
          <div>
            <h4 className="text-neutral-200 font-medium mb-1.5">The Challenge</h4>
            <p>{project.challenge}</p>
          </div>
          <div>
            <h4 className="text-neutral-200 font-medium mb-1.5">Solution</h4>
            <p>{project.solution}</p>
          </div>
          <div>
            <h4 className="text-neutral-200 font-medium mb-2">Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-medium text-neutral-300 bg-white/[0.05] border border-white/[0.08] px-3 py-1 rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="relative mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {project.prototypeLinks && project.prototypeLinks.length > 0 ? (
            <>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600 text-sm font-medium transition-colors cursor-pointer shrink-0"
              >
                Close
              </button>
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-end gap-2.5">
                {project.prototypeLinks.map((link, idx) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                      idx === 0
                        ? 'bg-white text-neutral-950 hover:bg-neutral-200'
                        : 'bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-200 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </div>
            </>
          ) : externalUrl ? (
            <>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600 text-sm font-medium transition-colors cursor-pointer"
              >
                Close
              </button>
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-neutral-950 hover:bg-neutral-200 text-sm font-semibold transition-colors"
              >
                {externalLabel}
                <ArrowUpRight size={16} />
              </a>
            </>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto sm:ml-auto px-6 py-2.5 rounded-xl bg-white text-neutral-950 hover:bg-neutral-200 text-sm font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
