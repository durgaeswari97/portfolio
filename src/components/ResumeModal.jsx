import { Download, FileText, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  HACKATHON,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose, onToast }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
    onToast('Print dialog opened — choose "Save as PDF" to download.');
  };

  const handleDownloadTxt = () => {
    const lines = [
      `${PERSONAL_INFO.name} — ${PERSONAL_INFO.headline}`,
      `Location: ${PERSONAL_INFO.location}`,
      `Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone}`,
      `GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin}`,
      `Featured Live Demo: ${PERSONAL_INFO.featuredLiveDemo}`,
      '',
      'SUMMARY',
      PERSONAL_INFO.summary,
      '',
      'TECHNICAL SKILLS',
      ...SKILL_CATEGORIES.map((c) => `- ${c.title}: ${c.skills.join(', ')}`),
      '',
      'PROJECTS',
      ...PROJECTS.flatMap((p) => [
        `* ${p.title} (${p.badge})`,
        ...p.highlights.map((h) => `  - ${h}`),
      ]),
      '',
      'INTERNSHIP EXPERIENCE',
      ...EXPERIENCES.map(
        (e) => `* ${e.role} | ${e.company} (${e.location}) | ${e.period}\n  ${e.summary}`
      ),
      '',
      'HACKATHON & CERTIFICATIONS',
      `* ${HACKATHON.event} — ${HACKATHON.team} (${HACKATHON.status}): ${HACKATHON.project}`,
      ...CERTIFICATIONS.map((c) => `* ${c.title} — ${c.issuer} (${c.period})`),
      '',
      'EDUCATION',
      ...EDUCATION.map((ed) => `* ${ed.degree} | ${ed.institution} (${ed.period}) — ${ed.score}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Durga_Eswari_R_Resume_Summary.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onToast('Resume summary downloaded!');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3
                id="resume-modal-title"
                className="font-display text-lg font-bold text-slate-900 dark:text-white"
              >
                Resume Preview (Placeholder)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Drop your PDF at <code className="font-mono">public/resume.pdf</code> or save/print below.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume modal"
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm text-slate-700 dark:text-slate-300">
          <div>
            <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {PERSONAL_INFO.name}
            </p>
            <p className="font-medium text-emerald-600 dark:text-emerald-400">
              {PERSONAL_INFO.headline}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {PERSONAL_INFO.location} • {PERSONAL_INFO.email} • {PERSONAL_INFO.phone}
            </p>
          </div>

          <p className="leading-relaxed">{PERSONAL_INFO.summary}</p>

          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <p className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Key Highlights
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs sm:text-sm">
              <li>Deployed Divine Trails (MERN + Capacitor Android) on Render &amp; MongoDB Atlas</li>
              <li>Smart India Hackathon (SIH) 2026 — Advanced to Next Level (Cyclone AI)</li>
              <li>4 Internships / OJT across Front-End, Full-Stack MERN, AI &amp; DS, and Java</li>
              <li>MCA CGPA: 8.17 (Bharathiar University) • B.Sc. Mathematics (Distinction)</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save PDF</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
          >
            <Download className="h-4 w-4" />
            <span>Download Summary (.txt)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
