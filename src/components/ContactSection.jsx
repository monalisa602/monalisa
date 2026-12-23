import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import SpotlightCard from './SpotlightCard';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-violet-500/15">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 sm:mb-12 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400 mb-2">
              06 / Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-violet-50">
              Let’s build something{' '}
              <span className="font-editorial font-normal italic text-violet-glow">
                thoughtful
              </span>{' '}
              together.
            </h2>
            <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-violet-200/75">
              Whether it’s a web development role, a React.js / React Native project, or an IoT dashboard
              collaboration, feel free to reach out directly.
            </p>
          </div>
        </Reveal>

        {/* Centered Direct Contact Card */}
        <Reveal className="mx-auto max-w-xl">
          <SpotlightCard className="rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-violet-50 text-center">Direct Contact</h3>

              {/* Email */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-violet-500/25 bg-[#090510]/85 p-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600/25 border border-violet-400/30 text-violet-300">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-violet-300/65">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="block truncate text-sm font-semibold text-violet-50 hover:text-violet-300 transition-colors"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 bg-[#120a22] text-violet-200 hover:border-violet-300 hover:text-violet-50 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-violet-300" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-xl border border-violet-500/25 bg-[#090510]/85 p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-950/70 border border-violet-500/30 text-violet-300">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-violet-300/65">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-violet-50">{profile.location}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4 border-t border-violet-500/20 flex flex-col items-center">
              <p className="font-mono text-[10px] uppercase tracking-wider text-violet-300/65 mb-3">
                Profiles
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {profile.linkedinUrl ? (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-violet-500/35 bg-[#120a22] px-3.5 py-2 text-xs font-semibold text-violet-100 hover:border-violet-300 hover:bg-violet-600/25 transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span
                    title="Set profile.linkedinUrl in src/data/profile.js with your public LinkedIn URL"
                    className="inline-flex items-center gap-2 rounded-xl border border-dashed border-violet-500/40 bg-[#0a0612]/80 px-3.5 py-2 text-xs font-medium text-violet-300/70"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn (public URL pending)
                  </span>
                )}

                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-violet-500/35 bg-[#120a22] px-3.5 py-2 text-xs font-semibold text-violet-100 hover:border-violet-300 hover:bg-violet-600/25 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
