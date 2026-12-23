import { useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  FileText,
  Linkedin,
  Mail,
} from 'lucide-react';
import { profile } from '../data/profile';
import portraitImg from '../assets/monalisa.jpg';

export default function Hero({ onOpenResume }) {
  const frameRef = useRef(null);

  const handlePhotoMove = (e) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.transform = `perspective(1000px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-4px)`;
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handlePhotoLeave = () => {
    if (frameRef.current) {
      frameRef.current.style.transform = '';
    }
  };

  const [firstName, ...restName] = profile.name.split(' ');
  const lastName = restName.join(' ');

  return (
    <section
      id="top"
      className="relative min-h-[88vh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden"
    >
      {/* Left Floating Vertical Social Rail (desktop) */}
      <aside
        aria-label="Quick contact links"
        className="no-print hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col gap-2.5"
      >
        <a
          href={`mailto:${profile.email}`}
          title="Email"
          aria-label="Email Monalisa"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-[#0c0714]/80 backdrop-blur-md text-violet-200/80 hover:text-violet-50 hover:border-violet-400 hover:bg-violet-600/25 hover:shadow-[0_0_18px_rgba(139,92,246,0.35)] transition-all"
        >
          <Mail className="w-4 h-4" />
        </a>
        {profile.linkedinUrl ? (
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            title="LinkedIn"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-[#0c0714]/80 backdrop-blur-md text-violet-200/80 hover:text-violet-50 hover:border-violet-400 hover:bg-violet-600/25 hover:shadow-[0_0_18px_rgba(139,92,246,0.35)] transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        ) : (
          <span
            title="Add your public LinkedIn URL in src/data/profile.js"
            aria-label="LinkedIn pending public URL"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-dashed border-violet-500/25 bg-[#0c0714]/55 text-violet-400/45"
          >
            <Linkedin className="w-4 h-4" />
          </span>
        )}
        <button
          type="button"
          onClick={onOpenResume}
          title="Resume"
          aria-label="Open Resume Preview"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-[#0c0714]/80 backdrop-blur-md text-violet-200/80 hover:text-violet-50 hover:border-violet-400 hover:bg-violet-600/25 hover:shadow-[0_0_18px_rgba(139,92,246,0.35)] transition-all cursor-pointer"
        >
          <FileText className="w-4 h-4" />
        </button>
      </aside>

      <div className="relative mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column (matching reference layout) */}
          <div className="lg:col-span-7 animate-fade-up">
            {/* Giant Name Headline */}
            <h1 className="text-5xl sm:text-6xl xl:text-[4.5rem] font-extrabold tracking-tight leading-[1.02] text-violet-50">
              {firstName}{' '}
              <span className="font-editorial font-normal italic text-violet-glow text-[1.12em]">
                {lastName}
              </span>
            </h1>

            {/* Strong Role Subheadline */}
            <h2 className="mt-5 text-2xl sm:text-3xl font-bold tracking-tight leading-[1.2] text-violet-50">
              Web Developer building{' '}
              <span className="font-editorial font-normal italic text-violet-300 text-[1.15em]">
                modern web &amp; IoT
              </span>{' '}
              apps.
            </h2>

            {/* Concise Bio */}
            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-violet-200/75">
              I build responsive web and mobile applications using React.js and React Native —
              connecting polished user interfaces with REST APIs, real-time MQTT telemetry,
              and reliable frontend-backend integration.
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="btn-violet inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold"
              >
                View My Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-lg border border-violet-500/35 bg-[#0e0819]/80 backdrop-blur-md px-6 py-3 text-sm font-semibold text-violet-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-300 hover:bg-violet-600/20 hover:shadow-[0_0_24px_rgba(139,92,246,0.28)] cursor-pointer"
              >
                <Download className="w-4 h-4 text-violet-300" />
                Download Resume
              </button>
            </div>

            {/* Inline Quick Links Row */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-violet-300/75">
              {profile.linkedinUrl ? (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-violet-100 transition-colors"
                >
                  LinkedIn <ArrowUpRight className="w-3.5 h-3.5 text-violet-400" />
                </a>
              ) : (
                <span
                  title="Update profile.linkedinUrl in src/data/profile.js"
                  className="inline-flex items-center gap-1 text-violet-400/55 cursor-help"
                >
                  LinkedIn <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </span>
              )}
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1 hover:text-violet-100 transition-colors"
              >
                Email <ArrowUpRight className="w-3.5 h-3.5 text-violet-400" />
              </a>
            </div>

            {/* Live Availability Status Line */}
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-violet-300/75">
              <span className="h-2 w-2 rounded-full bg-violet-400 pulse-dot" />
              <span>
                Currently <span className="text-violet-100 font-medium">{profile.currentRole}</span>{' '}
                at {profile.currentCompany} · {profile.locationShort}
              </span>
            </div>
          </div>

          {/* Right Circular Portrait Photo Column (with violet ring & 3D cursor tilt) */}
          <div
            className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-up"
            style={{ animationDelay: '120ms' }}
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[350px] aspect-square">
              {/* Soft outer violet halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full blur-3xl opacity-50"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(139,92,246,0.55), rgba(76,29,149,0.2) 58%, transparent 78%)',
                }}
              />

              {/* Subtle offset circular wireframe accent ring */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-full border border-violet-500/45 bg-violet-950/15"
              />

              {/* Outer fine dotted orbit ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full border border-dashed border-violet-400/30 animate-[spin_28s_linear_infinite]"
              />

              {/* Main Circular Tilt + Spotlight Portrait Frame */}
              <div
                ref={frameRef}
                onMouseMove={handlePhotoMove}
                onMouseLeave={handlePhotoLeave}
                className="spotlight-card relative h-full w-full rounded-full overflow-hidden border-2 border-violet-400/60 bg-[#0e0819] p-1.5 shadow-[0_24px_64px_rgba(0,0,0,0.8),0_0_42px_rgba(124,58,237,0.38)] transition-transform duration-200 ease-out"
              >
                <div className="h-full w-full rounded-full overflow-hidden">
                  <img
                    src={portraitImg}
                    alt={`${profile.name} — ${profile.currentRole}`}
                    className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 hover:scale-[1.05]"
                  />
                </div>
              </div>

              {/* Minimal floating role pill below circle */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-10 whitespace-nowrap">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-[#090410]/90 backdrop-blur-md px-3.5 py-1.5 font-mono text-[10px] font-medium text-violet-100 shadow-[0_8px_24px_rgba(0,0,0,0.65),0_0_18px_rgba(139,92,246,0.28)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400 pulse-dot" />
                  React.js · React Native · IoT
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
