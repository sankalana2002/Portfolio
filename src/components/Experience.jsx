import React from 'react';
import { experienceData } from '../data/portfolioData';
import { Briefcase, Calendar, CheckCircle2, Sparkles } from 'lucide-react';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-mono mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Practical Experience</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100 light:text-slate-900 font-sans mb-4">
            Experience & <span className="gradient-text">Timeline</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Academic projects, team collaborations, freelance client work, and engineering assignments.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Central Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-blue via-brand-purple to-brand-cyan -translate-x-1/2 opacity-40" />

          <div className="space-y-12">
            {experienceData.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Glowing Timeline Connector Node */}
                  <div className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 w-8 h-8 rounded-full bg-[#0B0F19] border-2 border-brand-purple flex items-center justify-center shadow-lg shadow-brand-purple/40 z-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse" />
                  </div>

                  {/* Timeline Card */}
                  <div className="pl-12 sm:pl-0 sm:w-1/2 sm:px-8 w-full">
                    <div className="glass-card p-6 rounded-3xl border border-white/10 hover:border-brand-blue/50 transition-all duration-300 shadow-xl group">
                      
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-3 py-1 rounded-full bg-brand-purple/20 text-brand-purple text-xs font-mono border border-brand-purple/30">
                          {item.type}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                          <Calendar className="w-3.5 h-3.5 text-brand-cyan" />
                          <span>{item.period}</span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-slate-100 light:text-slate-900 group-hover:text-brand-cyan transition-colors">
                        {item.role}
                      </h3>
                      <p className="text-xs font-mono text-slate-400 mb-3">
                        {item.company}
                      </p>

                      <p className="text-slate-300 light:text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>

                      <div className="space-y-1.5 pt-2 border-t border-white/10">
                        {item.highlights.map((point, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 light:text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
