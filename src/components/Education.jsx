import React from 'react';
import { educationData } from '../data/portfolioData';
import { GraduationCap, BookOpen, Award, CheckCircle2, Calendar, MapPin, Building2 } from 'lucide-react';

export const Education = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-slate-950/40 light:bg-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/30 text-brand-purple text-xs font-mono mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100 light:text-slate-900 font-sans mb-4">
            Education & <span className="gradient-text">Qualifications</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Higher education degrees, specialized diplomas, cybersecurity training, and core technical coursework.
          </p>
        </div>

        {/* Qualifications List Cards */}
        <div className="space-y-6 mb-12">
          {educationData.qualifications.map((qual) => (
            <div 
              key={qual.id} 
              className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden shadow-xl hover:border-brand-cyan/40 transition-all duration-300 group"
            >
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-tr ${qual.gradient} opacity-10 rounded-full blur-3xl pointer-events-none group-hover:opacity-20 transition-opacity`} />

              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr from-brand-blue via-brand-purple to-brand-cyan p-0.5 shrink-0 shadow-xl">
                    <div className="w-full h-full bg-[#0B0F19] rounded-[14px] flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 text-brand-cyan" />
                    </div>
                  </div>
                  <div>
                    <span className="px-3 py-1 rounded-full bg-brand-blue/20 text-brand-cyan text-xs font-mono border border-brand-cyan/30 inline-block mb-2">
                      {qual.badge} • {qual.status}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-100 light:text-slate-900 group-hover:text-brand-cyan transition-colors">
                      {qual.degree}
                    </h3>
                    <p className="text-slate-300 light:text-slate-600 text-sm font-medium mt-1 flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-brand-purple inline shrink-0" />
                      <span>{qual.institution}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/60 light:bg-slate-200 border border-white/10">
                    <Calendar className="w-4 h-4 text-brand-cyan" />
                    <span>{qual.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/60 light:bg-slate-200 border border-white/10">
                    <MapPin className="w-4 h-4 text-brand-purple" />
                    <span>{qual.location}</span>
                  </div>
                </div>
              </div>

              <p className="text-slate-300 light:text-slate-600 text-xs sm:text-sm leading-relaxed pt-5">
                {qual.description}
              </p>
            </div>
          ))}
        </div>

        {/* Academic Achievements Highlight */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 mb-12 shadow-xl">
          <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center gap-2 mb-4">
            <Award className="w-4 h-4 text-emerald-400" />
            <span>Academic Highlights & Milestones</span>
          </h4>
          <div className="grid sm:grid-cols-3 gap-4">
            {educationData.achievements.map((achieve, i) => (
              <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 light:text-slate-700 bg-slate-900/40 p-4 rounded-2xl border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{achieve}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Coursework Grid */}
        <div>
          <h3 className="text-xl font-bold text-slate-100 light:text-slate-900 mb-6 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-brand-cyan" />
            <span>Key Coursework & Specializations</span>
          </h3>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {educationData.coursework.map((course, idx) => (
              <div
                key={idx}
                className="glass-card p-3.5 rounded-xl border border-white/10 hover:border-brand-cyan/40 transition-colors flex items-center gap-2.5"
              >
                <span className="w-2 h-2 rounded-full bg-brand-cyan shrink-0" />
                <span className="text-slate-200 light:text-slate-800 text-xs font-medium">
                  {course}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
