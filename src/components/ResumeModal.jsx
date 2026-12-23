import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { profile } from '../data/profile';

const resumeData = {
  name: 'MONALISA PATRA',
  location: 'Bhubaneswar, Odisha',
  email: 'pmonalisa603@gmail.com',
  summary:
    'Front-End Developer with hands-on experience building responsive web and mobile applications using React.js and React Native. Experienced in REST API integration, real-time IoT communication using MQTT, responsive UI development, and frontend-backend integration. Currently working at Bariflo Cybernetics Pvt. Ltd., contributing to web and mobile application development with a focus on usability, performance, and reliable data-driven interfaces.',
  experience: {
    company: 'Bariflo Cybernetics Pvt. Ltd.',
    role: 'Front-End Developer',
    period: 'Dec 2025 – Present',
    bullets: [
      'Develop responsive and reusable UI components using React.js with a focus on usability and performance.',
      'Build and maintain web applications and company websites using modern frontend technologies.',
      'Develop responsive mobile application interfaces using React Native.',
      'Integrate REST APIs for retrieving, submitting, and managing application data.',
      'Implement MQTT-based real-time communication for IoT dashboards and live equipment data.',
      'Work on frontend-backend integration, API response handling, application states, and error handling.',
      'Test and debug application functionality across development environments and mobile emulators.',
    ],
  },
  skills: [
    { label: 'Languages', value: 'JavaScript (ES6+), HTML5, CSS3' },
    {
      label: 'Frontend',
      value: 'React.js, React Native, Tailwind CSS, Responsive Web Design',
    },
    { label: 'API & Communication', value: 'REST APIs, MQTT' },
    { label: 'Tools', value: 'Git, GitHub, VS Code, Postman' },
    {
      label: 'Core Areas',
      value: 'API Integration, Frontend-Backend Integration, Real-Time Data, Responsive UI',
    },
  ],
  projects: [
    {
      title: 'IOCL Treatment Process Application',
      bullets: [
        'Developed responsive React Native interfaces for treatment-process equipment and operational dashboards.',
        'Integrated backend APIs for manual equipment control, status retrieval, and operation logs across modules such as Flocculation and Coagulant Dosing.',
        'Worked with MQTT-based real-time equipment communication and validated frontend-backend control flows.',
      ],
    },
    {
      title: 'AquaFarming Application',
      org: 'Bariflo Cybernetics Pvt. Ltd.',
      bullets: [
        'Developed responsive application interfaces using React.js and JavaScript.',
        'Integrated REST APIs for application data communication.',
        'Implemented MQTT for real-time IoT data exchange and dashboard updates.',
        'Designed responsive interfaces using Tailwind CSS.',
      ],
    },
    {
      title: 'Hospital Management System',
      org: 'Internship Project',
      bullets: [
        'Developed a hospital management system using React.js, Node.js, Express.js, MongoDB, and Tailwind CSS.',
        'Designed responsive user interfaces using Tailwind CSS.',
      ],
    },
  ],
  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      detail: 'United School of Business Management (USBM), BBSR | 2023 – 2025',
    },
    { degree: 'Graduation', detail: 'F.M. University | 2020 – 2023' },
    { degree: 'CHSE (+2)', detail: 'SriRam R.H.S.S | 2018 – 2020' },
    { degree: 'Matriculation (10th)', detail: 'BSE Odisha | 2018' },
  ],
  internship:
    'Web Development Internship | Hospital Management System | React.js, Node.js, Express.js, MongoDB, Tailwind CSS',
  languages: 'English, Hindi, Odia',
  interests: 'Travelling, Reading',
};

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
      onClick={onClose}
    >
      <div
        className="modal-in relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-2xl border border-violet-500/35 bg-[#0c0716] shadow-[0_28px_80px_rgba(0,0,0,0.85),0_0_48px_rgba(124,58,237,0.28)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Toolbar */}
        <div className="no-print flex items-center justify-between gap-4 border-b border-violet-500/25 bg-[#120a22] px-5 py-3">
          <div>
            <h2 className="text-sm font-bold text-violet-50">Resume Preview</h2>
            <p className="text-[11px] text-violet-300/75">
              Click Print / Save PDF to download a clean one-page resume
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="btn-violet inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-violet-500/30 bg-[#0b0614] text-violet-200 hover:text-violet-50 hover:border-violet-400 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document matching updated resume PDF */}
        <div
          id="printable-resume"
          className="overflow-y-auto p-6 sm:p-9 bg-white text-neutral-900 space-y-4 text-[12px] leading-[1.48]"
        >
          {/* Header */}
          <div className="text-center pb-1">
            <h1 className="text-[22px] font-extrabold tracking-wide uppercase text-neutral-950">
              {resumeData.name}
            </h1>
            <p className="text-[11.5px] text-neutral-700 mt-1">
              {resumeData.location} &nbsp;|&nbsp; {resumeData.email} &nbsp;|&nbsp;{' '}
              {profile.linkedinUrl ? (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  LinkedIn
                </a>
              ) : (
                <span>LinkedIn</span>
              )}
            </p>
          </div>

          {/* Professional Summary */}
          <section>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-400 pb-0.5 mb-1.5">
              Professional Summary
            </h3>
            <p className="text-neutral-800">{resumeData.summary}</p>
          </section>

          {/* Work Experience */}
          <section>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-400 pb-0.5 mb-1.5">
              Work Experience
            </h3>
            <div>
              <p className="font-bold text-neutral-950">
                {resumeData.experience.company} &nbsp;|&nbsp; {resumeData.experience.role}{' '}
                &nbsp;|&nbsp; {resumeData.experience.period}
              </p>
              <ul className="list-disc pl-4 mt-1 space-y-0.5 text-neutral-800">
                {resumeData.experience.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Technical Skills */}
          <section>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-400 pb-0.5 mb-1.5">
              Technical Skills
            </h3>
            <div className="space-y-0.5 text-neutral-800">
              {resumeData.skills.map((s) => (
                <p key={s.label}>
                  <span className="font-bold text-neutral-950">{s.label}:</span> {s.value}
                </p>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-400 pb-0.5 mb-1.5">
              Projects
            </h3>
            <div className="space-y-2">
              {resumeData.projects.map((p) => (
                <div key={p.title}>
                  <p className="font-bold text-neutral-950">
                    {p.title}
                    {p.org ? ` — ${p.org}` : ''}
                  </p>
                  <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-neutral-800">
                    {p.bullets.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-400 pb-0.5 mb-1.5">
              Education
            </h3>
            <div className="space-y-0.5 text-neutral-800">
              {resumeData.education.map((edu) => (
                <p key={edu.degree}>
                  <span className="font-bold text-neutral-950">{edu.degree}</span> — {edu.detail}
                </p>
              ))}
            </div>
          </section>

          {/* Internship */}
          <section>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-400 pb-0.5 mb-1.5">
              Internship
            </h3>
            <p className="text-neutral-800">
              <span className="font-bold text-neutral-950">Web Bucket</span> —{' '}
              {resumeData.internship}
            </p>
          </section>

          {/* Additional Information */}
          <section>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-400 pb-0.5 mb-1.5">
              Additional Information
            </h3>
            <p className="text-neutral-800">
              <span className="font-bold text-neutral-950">Languages:</span> {resumeData.languages}{' '}
              &nbsp;&nbsp;&nbsp;
              <span className="font-bold text-neutral-950">Interests:</span> {resumeData.interests}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
