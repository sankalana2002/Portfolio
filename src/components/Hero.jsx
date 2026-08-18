import React, { useState, useEffect } from 'react';
import { Mail, MessageSquare, ArrowRight, Download, Sparkles, Terminal, CheckCircle2 } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { personalInfo } from '../data/portfolioData';

export const Hero = ({ onOpenCVModal }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = personalInfo.roles;

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex, roles]);

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background Radial Glow Auras */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-blue/20 rounded-full blur-[120px] pointer-events-none animate-glow-pulse" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-brand-purple/20 rounded-full blur-[120px] pointer-events-none animate-glow-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Intro Details */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card border border-brand-cyan/30 text-xs font-mono mb-6 text-brand-cyan shadow-lg shadow-brand-cyan/10 animate-float">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Available for Software Engineering & Internships</span>
            </div>

            {/* Main Headings */}
            <h2 className="text-slate-400 font-mono text-sm sm:text-base tracking-wide mb-2 flex items-center gap-2">
              <span>Hello, I'm</span>
              <span className="h-px w-8 bg-brand-blue/50" />
            </h2>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-100 light:text-slate-900 mb-4 font-sans">
              <span className="block">Sachin</span>
              <span className="gradient-text block">Sankalana</span>
            </h1>

            {/* Dynamic Typing Title */}
            <div className="h-12 flex items-center mb-6">
              <h3 className="text-xl sm:text-2xl font-medium text-slate-300 light:text-slate-700 font-mono flex items-center gap-2">
                <span className="text-brand-purple">&gt;</span>
                <span className="text-brand-cyan font-semibold">{displayText}</span>
                <span className="w-2.5 h-6 bg-brand-blue animate-pulse" />
              </h3>
            </div>

            {/* Bio Paragraph */}
            <p className="text-slate-300 light:text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
              Passionate IT undergraduate specializing in full-stack software development, modern web architecture, and intuitive UI/UX design. Crafting scalable code and sleek digital experiences from Sri Lanka.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mb-10 w-full sm:w-auto">
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-blue via-brand-purple to-brand-cyan text-white font-semibold text-sm shadow-xl shadow-brand-blue/25 hover:shadow-brand-blue/40 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 group"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenCVModal}
                className="px-6 py-3.5 rounded-xl glass-card text-slate-200 light:text-slate-800 border border-white/15 light:border-slate-300 hover:border-brand-purple font-semibold text-sm hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-brand-purple" />
                <span>Download CV</span>
              </button>
            </div>

            {/* Social Icons Bar */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/10 light:border-slate-200 w-full max-w-md">
              <span className="text-xs font-mono text-slate-400">Connect:</span>
              <div className="flex items-center gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-xl bg-slate-800/80 light:bg-slate-200 text-slate-300 light:text-slate-700 hover:text-white hover:bg-brand-blue hover:scale-110 transition-all duration-200 shadow-md"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-xl bg-slate-800/80 light:bg-slate-200 text-slate-300 light:text-slate-700 hover:text-white hover:bg-brand-blue hover:scale-110 transition-all duration-200 shadow-md"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send Email"
                  className="p-2.5 rounded-xl bg-slate-800/80 light:bg-slate-200 text-slate-300 light:text-slate-700 hover:text-white hover:bg-brand-purple hover:scale-110 transition-all duration-200 shadow-md"
                >
                  <Mail className="w-4 h-4" />
                </a>

                <a
                  href={`https://wa.me/${personalInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Direct"
                  className="p-2.5 rounded-xl bg-slate-800/80 light:bg-slate-200 text-slate-300 light:text-slate-700 hover:text-white hover:bg-emerald-500 hover:scale-110 transition-all duration-200 shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Glass Code Visual Snapshot Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Outer Glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-blue via-brand-purple to-brand-cyan opacity-40 blur-xl animate-pulse" />

              {/* Code Window Container */}
              <div className="relative rounded-2xl glass-card overflow-hidden border border-white/15 shadow-2xl">
                {/* Header Bar */}
                <div className="px-4 py-3 bg-slate-950/80 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Terminal className="w-3.5 h-3.5 text-brand-cyan" />
                    <span>SachinProfile.config.js</span>
                  </div>
                  <Sparkles className="w-4 h-4 text-brand-purple animate-spin-slow" />
                </div>

                {/* Code Content */}
                <div className="p-6 font-mono text-xs sm:text-sm leading-relaxed space-y-3 bg-[#0D1322]/90 text-slate-300 overflow-x-auto">
                  <p className="text-slate-500">// Personal Information Schema</p>
                  <p>
                    <span className="text-brand-purple">const</span>{' '}
                    <span className="text-brand-cyan">developer</span> = &#123;
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-400">name</span>:{' '}
                    <span className="text-emerald-400">"{personalInfo.name}"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-400">status</span>:{' '}
                    <span className="text-emerald-400">"BIT Undergraduate"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-400">location</span>:{' '}
                    <span className="text-emerald-400">"{personalInfo.location}"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-400">coreTech</span>: [
                    <span className="text-amber-300">"Java"</span>,{' '}
                    <span className="text-amber-300">"React.js"</span>,{' '}
                    <span className="text-amber-300">"Node.js"</span>],
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-400">passion</span>:{' '}
                    <span className="text-emerald-400">"Full-Stack & Security"</span>
                  </p>
                  <p>&#125;;</p>

                  <div className="pt-2 border-t border-white/10 text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Ready for recruitment & projects</span>
                  </div>
                </div>
              </div>

              {/* Floating Stat Badge */}
              <div className="absolute -bottom-6 -left-6 rounded-2xl glass-card p-4 border border-white/20 shadow-xl hidden sm:flex items-center gap-3 animate-float">
                <div className="w-10 h-10 rounded-xl bg-brand-purple/20 text-brand-purple flex items-center justify-center font-bold text-lg">
                  BIT
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400">Undergraduate</p>
                  <p className="text-sm font-bold text-slate-100">Information Tech</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
