import React from 'react';
import { ArrowUp, Code2 } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { personalInfo } from '../data/portfolioData';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#070A12] border-t border-white/10 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand & Title */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-purple p-0.5 shadow-md">
              <div className="w-full h-full bg-[#0B0F19] rounded-[10px] flex items-center justify-center">
                <Code2 className="w-4 h-4 text-brand-cyan" />
              </div>
            </div>
            <div>
              <span className="text-slate-100 font-bold text-base tracking-tight block">
                Sachin Sankalana
              </span>
              <span className="text-xs font-mono text-slate-400">
                IT Undergraduate & Software Engineer
              </span>
            </div>
          </div>

          {/* Copyright text */}
          <div className="text-center text-xs font-mono text-slate-400">
            <p>© 2026 Sachin Sankalana. All Rights Reserved.</p>
            <p className="text-[11px] text-slate-400 mt-1 flex items-center justify-center gap-1">
              <span>Engineered with React & Tailwind CSS</span>
            </p>
          </div>

          {/* Back to Top & Socials */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              aria-label="Back to Top"
              className="p-2.5 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-purple text-white hover:scale-110 transition-transform shadow-lg shadow-brand-blue/20"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
};
