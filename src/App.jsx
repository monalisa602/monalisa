import { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Compass,
  GraduationCap,
  Languages,
  Layers,
  MapPin,
  Radio,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  education,
  experience,
  focusPillars,
  profile,
  projects,
  skillGroups,
  stats,
} from './data/profile';
import CursorBackground from './components/CursorBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { ProjectMockup } from './components/ProjectMockups';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import ContactSection from './components/ContactSection';
import Reveal from './components/Reveal';
import SpotlightCard from './components/SpotlightCard';

const skillFilters = [
  { id: 'all', label: 'All Skills' },
  { id: 'frontend', label: 'Frontend & Mobile' },
  { id: 'iot', label: 'IoT & APIs' },
  { id: 'tools', label: 'Tools' },
];

const projectFilters = ['All', 'IoT & Real-Time', 'Web', 'Mobile'];

const pillarIcons = {
  ui: Layers,
  iot: Radio,
  api: Code2,
};

const groupIcons = {
  frontend: Sparkles,
  iot: Radio,
  tools: Wrench,
};

export default function App() {
  const [skillFilter, setSkillFilter] = useState('all');
  const [projectFilter, setProjectFilter] = useState('All');
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const filteredSkills =
    skillFilter === 'all'
      ? skillGroups
      : skillGroups.filter((g) => g.filter === skillFilter);

  const filteredProjects =
    projectFilter === 'All'
      ? projects
      : projects.filter((p) => p.tags.includes(projectFilter));

  const activeProjectIndex = projects.findIndex((p) => p.id === activeProjectId);
  const activeProject = activeProjectIndex >= 0 ? projects[activeProjectIndex] : null;

  const handleSelectPrev = () => {
    if (activeProjectIndex < 0) return;
    const prevIdx = (activeProjectIndex - 1 + projects.length) % projects.length;
    setActiveProjectId(projects[prevIdx].id);
  };

  const handleSelectNext = () => {
    if (activeProjectIndex < 0) return;
    const nextIdx = (activeProjectIndex + 1) % projects.length;
    setActiveProjectId(projects[nextIdx].id);
  };

  return (
    <div className="relative min-h-screen bg-[#050308] text-violet-50 selection:bg-violet-500/35 selection:text-violet-50">
      {/* Live cursor-reactive violet particle & glow background */}
      <CursorBackground />

      <div className="relative z-10">
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main className="no-print">
          {/* Hero */}
          <Hero onOpenResume={() => setResumeOpen(true)} />

          {/* Quick Stats Strip */}
          <section aria-label="Highlights" className="pb-16 sm:pb-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {stats.map((stat) => (
                    <SpotlightCard
                      key={stat.label}
                      className="surface-card-interactive rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
                    >
                      <p className="font-mono text-xl sm:text-2xl font-bold tracking-tight text-violet-50">
                        {stat.value}
                      </p>
                      <div className="mt-2">
                        <p className="text-xs font-semibold text-violet-300">{stat.label}</p>
                        <p className="text-[11px] text-violet-300/60 mt-0.5">{stat.sub}</p>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* 01 / About Bento Grid */}
          <section id="about" className="py-16 sm:py-24 border-t border-violet-500/15">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400 mb-2">
                      01 / About
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-violet-50">
                      Clean interfaces, backed by{' '}
                      <span className="font-editorial font-normal italic text-violet-glow">
                        reliable
                      </span>{' '}
                      data.
                    </h2>
                  </div>
                  <p className="font-mono text-xs text-violet-300/70">
                    {profile.currentRole} · {profile.currentSince}
                  </p>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
                {/* Main Summary */}
                <Reveal className="lg:col-span-7">
                  <SpotlightCard className="rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between gap-6">
                    <div>
                      <h3 className="text-lg font-bold text-violet-50 mb-3">
                        Professional Summary
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-violet-200/80">
                        {profile.summary}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-violet-500/20">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600/20 border border-violet-400/30 px-3 py-1 font-mono text-xs font-medium text-violet-200">
                        <MapPin className="w-3.5 h-3.5 text-violet-400" />
                        {profile.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/25 bg-[#090510]/80 px-3 py-1 font-mono text-xs text-violet-200/85">
                        <Briefcase className="w-3.5 h-3.5 text-violet-400" />
                        {profile.currentCompany}
                      </span>
                    </div>
                  </SpotlightCard>
                </Reveal>

                {/* Personal Info Cards */}
                <Reveal delay={80} className="lg:col-span-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 h-full">
                    <SpotlightCard className="rounded-2xl p-5 flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600/25 border border-violet-400/30 text-violet-300">
                        <Languages className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-violet-50">Languages</h3>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {profile.languages.map((lang) => (
                            <span
                              key={lang}
                              className="rounded-lg border border-violet-500/25 bg-[#0a0512]/80 px-2.5 py-1 text-xs font-medium text-violet-200"
                            >
                              {lang}
                            </span>
                          ))}
                        </div>
                      </div>
                    </SpotlightCard>

                    <SpotlightCard className="rounded-2xl p-5 flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-700/25 border border-violet-400/30 text-violet-200">
                        <Compass className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-violet-50">Interests</h3>
                        <p className="text-xs text-violet-300/70 mt-1">
                          Outside the editor, I enjoy exploring new places and reading.
                        </p>
                        <div className="flex flex-wrap gap-1.5 mt-2.5">
                          {profile.interests.map((interest) => (
                            <span
                              key={interest}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600/20 border border-violet-400/30 px-2.5 py-1 text-xs font-medium text-violet-200"
                            >
                              {interest === 'Reading' ? (
                                <BookOpen className="w-3 h-3 text-violet-300" />
                              ) : (
                                <Compass className="w-3 h-3 text-violet-300" />
                              )}
                              {interest}
                            </span>
                          ))}
                        </div>
                      </div>
                    </SpotlightCard>
                  </div>
                </Reveal>

                {/* 3 Focus Pillars */}
                {focusPillars.map((pillar, idx) => {
                  const Icon = pillarIcons[pillar.id] || Layers;
                  return (
                    <Reveal key={pillar.id} delay={idx * 70} className="lg:col-span-4">
                      <SpotlightCard className="surface-card-interactive rounded-2xl p-6 h-full">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600/20 border border-violet-400/30 text-violet-300 mb-4 shadow-[0_0_16px_rgba(124,58,237,0.22)]">
                          <Icon className="w-5 h-5" />
                        </span>
                        <h3 className="text-base font-bold text-violet-50">{pillar.title}</h3>
                        <p className="text-sm leading-relaxed text-violet-200/75 mt-2">
                          {pillar.description}
                        </p>
                      </SpotlightCard>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 02 / Skills */}
          <section id="skills" className="py-16 sm:py-24 border-t border-violet-500/15">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400 mb-2">
                      02 / Technical Skills
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-violet-50">
                      Tools &amp; technologies I{' '}
                      <span className="font-editorial font-normal italic text-violet-glow">
                        build with
                      </span>
                      .
                    </h2>
                  </div>

                  {/* Filter Tabs */}
                  <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#0c0714]/85 p-1 border border-violet-500/25 w-fit backdrop-blur-md">
                    {skillFilters.map((f) => {
                      const active = skillFilter === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setSkillFilter(f.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-violet-600/35 text-violet-50 border border-violet-400/40 shadow-[0_0_16px_rgba(139,92,246,0.3)]'
                              : 'text-violet-300/70 border border-transparent hover:text-violet-100'
                          }`}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {filteredSkills.map((group, idx) => {
                  const Icon = groupIcons[group.filter] || Code2;
                  return (
                    <Reveal key={group.category} delay={idx * 60}>
                      <SpotlightCard className="surface-card-interactive rounded-2xl p-6 h-full flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="text-base font-bold text-violet-50">
                              {group.category}
                            </h3>
                            <Icon className="w-4 h-4 text-violet-400" />
                          </div>
                          <p className="text-xs leading-relaxed text-violet-300/70 mb-5">
                            {group.description}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="rounded-lg border border-violet-500/25 bg-[#090510]/85 px-3 py-1.5 font-mono text-xs font-medium text-violet-200 hover:border-violet-400 hover:bg-violet-600/25 hover:text-violet-50 hover:shadow-[0_0_14px_rgba(139,92,246,0.28)] transition-all"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </SpotlightCard>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 03 / Projects */}
          <section id="projects" className="py-16 sm:py-24 border-t border-violet-500/15">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400 mb-2">
                      03 / Featured Work
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-violet-50">
                      Selected{' '}
                      <span className="font-editorial font-normal italic text-violet-glow">
                        projects
                      </span>
                      .
                    </h2>
                  </div>

                  {/* Project Filters */}
                  <div className="flex flex-wrap gap-1.5">
                    {projectFilters.map((filter) => {
                      const active = projectFilter === filter;
                      return (
                        <button
                          key={filter}
                          type="button"
                          onClick={() => setProjectFilter(filter)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? 'btn-violet'
                              : 'bg-[#0e0818]/80 text-violet-200/80 border-violet-500/25 hover:border-violet-400/55 hover:text-violet-50'
                          }`}
                        >
                          {filter}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {filteredProjects.map((project, idx) => (
                  <Reveal key={project.id} delay={idx * 80}>
                    <SpotlightCard
                      tilt
                      className="group rounded-2xl p-4 sm:p-5 h-full flex flex-col"
                    >
                      {/* Interactive UI Mockup */}
                      <button
                        type="button"
                        onClick={() => setActiveProjectId(project.id)}
                        className="block w-full text-left cursor-pointer focus:outline-none"
                        aria-label={`View details for ${project.title}`}
                      >
                        <ProjectMockup type={project.mockupType} />
                      </button>

                      {/* Content */}
                      <div className="pt-5 flex flex-col flex-1 justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="font-mono text-[11px] font-semibold text-violet-400">
                              {project.number} · {project.platform}
                            </span>
                          </div>
                          <h3 className="text-lg font-bold tracking-tight text-violet-50 group-hover:text-violet-300 transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-xs font-medium text-violet-300/65 mt-0.5 mb-3">
                            {project.organization}
                          </p>
                          <p className="text-sm leading-relaxed text-violet-200/75 line-clamp-3">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-violet-500/20">
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {project.tech.map((t) => (
                              <span
                                key={t}
                                className="rounded-md bg-[#090510]/85 border border-violet-500/25 px-2 py-0.5 font-mono text-[10.5px] text-violet-200"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveProjectId(project.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-200 hover:text-violet-50 transition-colors cursor-pointer"
                          >
                            View Case Study
                            <ArrowUpRight className="w-3.5 h-3.5 text-violet-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>
                        </div>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 04 / Experience */}
          <section id="experience" className="py-16 sm:py-24 border-t border-violet-500/15">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="mb-10 sm:mb-12">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400 mb-2">
                    04 / Experience
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-violet-50">
                    Work &amp;{' '}
                    <span className="font-editorial font-normal italic text-violet-glow">
                      internship
                    </span>{' '}
                    journey.
                  </h2>
                </div>
              </Reveal>

              <div className="relative pl-6 sm:pl-8 space-y-6">
                {/* Luminous violet rail */}
                <div
                  aria-hidden="true"
                  className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-violet-400 via-violet-600/60 to-violet-950"
                />

                {experience.map((job, idx) => (
                  <Reveal key={job.id} delay={idx * 90}>
                    <div className="relative">
                      {/* Timeline glowing dot */}
                      <span
                        className={`absolute -left-[22px] sm:-left-[26px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#050308] ${
                          idx === 0
                            ? 'bg-violet-400 shadow-[0_0_16px_rgba(167,139,250,0.9)] pulse-dot'
                            : 'bg-violet-600 shadow-[0_0_12px_rgba(124,58,237,0.7)]'
                        }`}
                      />
                      <SpotlightCard className="rounded-2xl p-6 sm:p-7">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span
                                className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider border ${
                                  idx === 0
                                    ? 'bg-violet-500/20 border-violet-400/35 text-violet-200'
                                    : 'bg-violet-900/35 border-violet-500/30 text-violet-300'
                                }`}
                              >
                                {job.type}
                              </span>
                              <span className="font-mono text-xs text-violet-300/65">
                                {job.location}
                              </span>
                            </div>
                            <h3 className="text-xl font-bold text-violet-50">{job.role}</h3>
                            <p className="text-sm font-semibold text-violet-200/85 mt-0.5">
                              {job.company}
                            </p>
                          </div>
                          <span className="font-mono text-xs font-medium text-violet-300/75 sm:text-right shrink-0">
                            {job.period}
                          </span>
                        </div>

                        <ul className="space-y-2 text-sm leading-relaxed text-violet-200/80">
                          {job.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400 shadow-[0_0_6px_rgba(167,139,250,0.8)]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 pt-4 border-t border-violet-500/20 flex flex-wrap gap-1.5">
                          {job.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-violet-500/25 bg-[#090510]/85 px-2.5 py-1 font-mono text-[11px] text-violet-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </SpotlightCard>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 05 / Education */}
          <section id="education" className="py-16 sm:py-24 border-t border-violet-500/15">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="mb-10 sm:mb-12">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400 mb-2">
                    05 / Education
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-violet-50">
                    Academic{' '}
                    <span className="font-editorial font-normal italic text-violet-glow">
                      foundation
                    </span>
                    .
                  </h2>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {education.map((edu, idx) => (
                  <Reveal key={edu.degree} delay={idx * 70}>
                    <SpotlightCard
                      className={`surface-card-interactive rounded-2xl p-6 h-full flex flex-col justify-between ${
                        edu.highlight ? 'ring-1 ring-violet-400/45' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <span
                            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                              edu.highlight
                                ? 'bg-violet-600/25 border-violet-400/40 text-violet-200 shadow-[0_0_18px_rgba(139,92,246,0.3)]'
                                : 'bg-[#090510]/85 border-violet-500/25 text-violet-300'
                            }`}
                          >
                            {edu.highlight ? (
                              <Award className="w-5 h-5" />
                            ) : (
                              <GraduationCap className="w-5 h-5" />
                            )}
                          </span>
                          <span className="font-mono text-xs text-violet-300/70">
                            {edu.period}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-violet-50">
                          {edu.degree}
                        </h3>
                        <p className="text-sm text-violet-200/75 mt-1">{edu.institution}</p>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 06 / Contact */}
          <ContactSection />
        </main>

        {/* Footer */}
        <footer className="no-print border-t border-violet-500/20 bg-[#07040c]/85 backdrop-blur-md py-8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-violet-900 border border-violet-300/30 text-violet-50 font-mono text-[11px] font-semibold">
                {profile.initials}
              </span>
              <div className="text-xs text-violet-300/70">
                <p className="font-semibold text-violet-50">© 2026 {profile.name}</p>
                <p>Built with React, Vite &amp; Tailwind CSS</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-medium text-violet-200/80">
              <a href="#projects" className="hover:text-violet-300 transition-colors">
                Projects
              </a>
              <a href="#experience" className="hover:text-violet-300 transition-colors">
                Experience
              </a>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="hover:text-violet-300 transition-colors cursor-pointer"
              >
                Resume
              </button>
              <a
                href="#top"
                aria-label="Back to top"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/35 bg-[#10091c] text-violet-200 hover:text-violet-50 hover:border-violet-300 hover:shadow-[0_0_14px_rgba(139,92,246,0.35)] transition-all"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
        onSelectPrev={handleSelectPrev}
        onSelectNext={handleSelectNext}
      />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
