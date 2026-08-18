import React from 'react';
import { X, Download, FileText, CheckCircle2, Mail, Phone, MapPin, Globe, Sparkles } from 'lucide-react';
import { personalInfo, skillsData, projectsData, educationData } from '../data/portfolioData';

export const CVModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Generate a downloadable text/markdown resume or trigger sample file download
    const cvText = `
====================================================
CURRICULUM VITAE - ${personalInfo.name.toUpperCase()}
${personalInfo.title}
====================================================

Location: ${personalInfo.location}
Email: ${personalInfo.email}
Phone: ${personalInfo.phone}
GitHub: ${personalInfo.githubDisplay}
LinkedIn: ${personalInfo.linkedinDisplay}

----------------------------------------------------
EDUCATION & QUALIFICATIONS
----------------------------------------------------
${educationData.qualifications.map(q => `* ${q.degree}
  Institution: ${q.institution} (${q.period})
  Status: ${q.status}`).join('\n\n')}

Coursework:
${educationData.coursework.map(c => `- ${c}`).join('\n')}

----------------------------------------------------
KEY SKILLS & TECHNICAL PROFICIENCIES
----------------------------------------------------
Languages: Java, JavaScript, Python, C#
Frontend: React.js, HTML5, CSS3, Tailwind CSS, TypeScript
Backend: Node.js, Express.js
Databases: MySQL, SQLite
Tools & Security: GitHub, Postman, Figma, Canva, Cisco Networking, Cybersecurity & Ethical Hacking

----------------------------------------------------
FEATURED PROJECTS
----------------------------------------------------
${projectsData.map(p => `* ${p.title}
  Tech: ${p.technologies.join(', ')}
  Description: ${p.description}`).join('\n\n')}

====================================================
© 2026 ${personalInfo.name}. All Rights Reserved.
    `.trim();

    const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Sachin_Sankalana_CV.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="glass-card max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-3xl border border-white/20 shadow-2xl relative bg-[#0D1322] text-slate-100 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          aria-label="Close CV Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-blue via-brand-purple to-brand-cyan p-0.5 shadow-lg">
            <div className="w-full h-full bg-[#0B0F19] rounded-[14px] flex items-center justify-center">
              <FileText className="w-6 h-6 text-brand-cyan" />
            </div>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100">
              Curriculum Vitae Preview
            </h2>
            <p className="text-xs font-mono text-slate-400">
              Sachin Sankalana • Software Developer & IT Undergraduate
            </p>
          </div>
        </div>

        {/* Document Content Simulation Card */}
        <div className="bg-slate-900/90 rounded-2xl p-6 border border-white/10 text-xs sm:text-sm text-slate-300 space-y-6 mb-8">
          {/* Header section */}
          <div>
            <h1 className="text-xl font-bold text-white gradient-text">
              {personalInfo.name}
            </h1>
            <p className="text-brand-cyan font-mono text-xs mt-0.5">
              {personalInfo.title}
            </p>
            <div className="flex flex-wrap gap-4 mt-3 text-slate-400 text-xs font-mono">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-brand-purple" /> {personalInfo.location}</span>
              <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-brand-blue" /> {personalInfo.email}</span>
              <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-emerald-400" /> {personalInfo.phone}</span>
            </div>
          </div>

          {/* Education Summary */}
          <div className="pt-4 border-t border-white/10">
            <h3 className="font-bold text-white text-sm mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-purple" />
              <span>Education & Qualifications</span>
            </h3>
            <div className="space-y-3">
              {educationData.qualifications.map(q => (
                <div key={q.id} className="bg-slate-800/40 p-3 rounded-xl border border-white/5">
                  <p className="font-medium text-slate-200">{q.degree}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{q.institution} • <span className="text-brand-cyan font-mono">{q.period}</span></p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Technical Skills */}
          <div className="pt-4 border-t border-white/10">
            <h3 className="font-bold text-white text-sm mb-2">Technical Proficiencies</h3>
            <div className="grid sm:grid-cols-2 gap-2 text-xs">
              <p><strong className="text-slate-200">Languages:</strong> Java, JavaScript, Python, C#</p>
              <p><strong className="text-slate-200">Frontend:</strong> React.js, HTML5, CSS3, Tailwind CSS, TypeScript</p>
              <p><strong className="text-slate-200">Backend & DB:</strong> Node.js, Express.js, MySQL, SQLite</p>
              <p><strong className="text-slate-200">Tools & Infra:</strong> GitHub, Postman, Figma, Canva, Cisco, Cybersecurity</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
          >
            Close
          </button>

          <button
            onClick={handleDownload}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-blue via-brand-purple to-brand-cyan text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-brand-blue/20 hover:scale-105 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download Official Resume</span>
          </button>
        </div>
      </div>
    </div>
  );
};
