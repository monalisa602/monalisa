import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      setScrollPct(pct);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const [firstName, ...restName] = profile.name.split(' ');
  const lastName = restName.join(' ');

  return (
    <>
      {/* Top violet scroll progress rail */}
      <div
        aria-hidden="true"
        className="no-print scroll-progress"
        style={{ width: `${scrollPct}%` }}
      />

      <header
        className={`no-print fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-xl bg-[#07040c]/82 border-b border-violet-500/20 shadow-[0_12px_36px_rgba(0,0,0,0.65)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto max-w-6xl flex items-center justify-between px-4 sm:px-6 lg:px-8 h-18 sm:h-20"
        >
          {/* Left Circular Radar Mark + Editorial Name */}
          <a
            href="#top"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-violet-400/55 bg-violet-950/50 shadow-[0_0_16px_rgba(139,92,246,0.35)] transition-transform duration-200 group-hover:scale-105">
              <span className="h-4.5 w-4.5 rounded-full border border-violet-400/35 flex items-center justify-center">
                <span className="h-2 w-2 rounded-full bg-violet-300 pulse-dot" />
              </span>
            </span>
            <span className="text-[15px] sm:text-base tracking-tight leading-none">
              <span className="font-bold text-violet-50">{firstName}</span>{' '}
              <span className="font-editorial italic text-[1.22em] text-violet-300">
                {lastName}
              </span>
            </span>
          </a>

          {/* Center Clean Nav Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-7">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-violet-300'
                      : 'text-violet-100/75 hover:text-violet-50'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1.5 inset-x-0 h-[2px] rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.85)]" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-violet-500/35 bg-[#10091c]/85 text-violet-100 hover:border-violet-400 transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="md:hidden border-t border-violet-500/25 px-4 py-4 bg-[#0b0614]/95 backdrop-blur-xl">
            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeId === link.id
                      ? 'bg-violet-600/25 text-violet-200 border border-violet-400/30'
                      : 'text-violet-200/75 hover:bg-violet-500/10 hover:text-violet-50'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
              className="btn-violet mt-3 w-full inline-flex items-center justify-center px-3 py-2.5 rounded-lg text-sm font-semibold cursor-pointer"
            >
              View / Download Resume
            </button>
          </div>
        )}
      </header>
    </>
  );
}
