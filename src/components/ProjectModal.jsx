import React from 'react';
import { X, ExternalLink, CheckCircle, Sparkles, Layers, ShieldCheck } from 'lucide-react';
import { Github } from './BrandIcons';

export const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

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
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gradient Header Banner */}
        <div className={`w-full h-44 sm:h-52 rounded-2xl bg-gradient-to-tr ${project.imageGradient} p-6 flex flex-col justify-end relative overflow-hidden mb-6 shadow-xl`}>
          <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
          <div className="relative z-10">
            <span className="px-3 py-1 rounded-full bg-black/40 text-brand-cyan text-xs font-mono border border-brand-cyan/30 mb-2 inline-block">
              {project.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-sans">
              {project.title}
            </h2>
            <p className="text-slate-200 text-xs sm:text-sm font-mono mt-1">
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-brand-cyan mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Project Overview</span>
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            {project.fullDescription}
          </p>
        </div>

        {/* Technologies Used */}
        <div className="mb-6">
          <h3 className="text-sm font-mono uppercase text-slate-400 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-brand-purple" />
            <span>Technologies & Stack</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-xl bg-slate-800/90 text-brand-cyan text-xs font-mono border border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Features List */}
        <div className="mb-8">
          <h3 className="text-sm font-mono uppercase text-slate-400 mb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Key Architectural Features</span>
          </h3>
          <div className="space-y-2">
            {project.features.map((feat, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs flex items-center gap-2 transition-colors border border-white/10"
          >
            <Github className="w-4 h-4" />
            <span>Source Code on GitHub</span>
          </a>

          <a
            href={project.demoUrl}
            onClick={(e) => {
              if (project.demoUrl === '#') {
                e.preventDefault();
                alert('Live preview coming soon! Code is available on GitHub.');
              }
            }}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white font-medium text-xs flex items-center gap-2 transition-all shadow-md"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Live Demonstration</span>
          </a>
        </div>
      </div>
    </div>
  );
};
