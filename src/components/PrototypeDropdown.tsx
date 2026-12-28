import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { PrototypeLink } from '../data/portfolioData';

interface PrototypeDropdownProps {
  links: PrototypeLink[];
}

export function PrototypeDropdown({ links }: PrototypeDropdownProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative w-full sm:w-auto">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 hover:border-emerald-500/40 text-emerald-300 hover:text-emerald-200 transition-all px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap cursor-pointer"
      >
        <span>Prototype</span>
        <ChevronDown
          size={15}
          strokeWidth={1.75}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 bottom-full mb-2 w-56 rounded-2xl border border-emerald-500/25 bg-[#121614]/95 backdrop-blur-xl shadow-2xl shadow-black/60 p-1.5 z-30"
        >
          {links.map((link) => (
            <a
              key={link.label}
              role="menuitem"
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="group/item flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium text-neutral-200 hover:text-white hover:bg-emerald-500/15 transition-colors whitespace-nowrap"
            >
              <span>{link.label}</span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.75}
                className="text-emerald-400 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-transform shrink-0"
              />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
