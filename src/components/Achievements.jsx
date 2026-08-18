import React from 'react';
import { achievementsData } from '../data/portfolioData';
import { Award, Code2, ShieldAlert, LayoutGrid, Sparkles } from 'lucide-react';

const iconMap = {
  Code2,
  Award,
  ShieldAlert,
  LayoutGrid
};

export const Achievements = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-slate-950/40 light:bg-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-mono mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>Honors & Certifications</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100 light:text-slate-900 font-sans mb-4">
            Achievements & <span className="gradient-text">Milestones</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Recognitions, software engineering achievements, and technical training credentials.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievementsData.map((item, idx) => {
            const IconComp = iconMap[item.icon] || Award;
            return (
              <div
                key={idx}
                className="glass-card p-6 rounded-3xl border border-white/10 hover:border-amber-400/40 hover:-translate-y-1.5 transition-all duration-300 shadow-xl group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 p-0.5 mb-5 shadow-lg shadow-amber-500/20 group-hover:rotate-6 transition-transform">
                    <div className="w-full h-full bg-[#0B0F19] rounded-[14px] flex items-center justify-center">
                      <IconComp className="w-6 h-6 text-amber-400" />
                    </div>
                  </div>

                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                    {item.category}
                  </span>

                  <h3 className="text-lg font-bold text-slate-100 light:text-slate-900 mb-2 group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-slate-300 light:text-slate-600 text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10 flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Verified Competency</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
