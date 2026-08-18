import React from 'react';
import { User, Target, Lightbulb, Shield, Code, Award, CheckCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const About = () => {
  const highlights = [
    {
      title: "Software Engineering Passion",
      description: "Writing clean, scalable code in Java, React, Node.js, and Python with modern design patterns.",
      icon: Code,
      color: "text-brand-blue bg-brand-blue/10 border-brand-blue/20"
    },
    {
      title: "Web, Networks & Security",
      description: "Comprehensive interest in web systems, Cisco network architecture, and cybersecurity fundamentals.",
      icon: Shield,
      color: "text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20"
    },
    {
      title: "Problem Solving & Innovation",
      description: "Analytical mindset committed to tackling complex algorithmic challenges and crafting robust solutions.",
      icon: Lightbulb,
      color: "text-brand-purple bg-brand-purple/10 border-brand-purple/20"
    },
    {
      title: "Continuous Growth Goal",
      description: "Dedicated to continuous learning and evolving into an influential, high-impact Software Engineer.",
      icon: Target,
      color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20"
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/30 text-brand-purple text-xs font-mono mb-4">
            <User className="w-3.5 h-3.5" />
            <span>Discover My Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100 light:text-slate-900 font-sans mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Bridging theoretical Information Technology principles with real-world software engineering practice.
          </p>
        </div>

        {/* Story & Grid Container */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Main Story Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card p-8 rounded-3xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-2xl font-bold text-slate-100 light:text-slate-900 mb-4">
                {personalInfo.about.heading}
              </h3>
              
              <p className="text-slate-300 light:text-slate-600 leading-relaxed text-base">
                {personalInfo.about.paragraph1}
              </p>

              <p className="text-slate-300 light:text-slate-600 leading-relaxed text-base">
                {personalInfo.about.paragraph2}
              </p>

              <div className="p-4 rounded-2xl bg-slate-900/60 light:bg-slate-100 border border-white/10 light:border-slate-200 mt-6">
                <p className="text-sm font-medium text-brand-cyan flex items-start gap-2">
                  <Award className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{personalInfo.about.goal}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-4">
            {highlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="glass-card p-5 rounded-2xl border border-white/10 hover:border-brand-blue/40 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border mb-3 ${item.color}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-slate-100 light:text-slate-900 mb-1 group-hover:text-brand-cyan transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-400 light:text-slate-600 text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

        {/* Stats Counter Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {personalInfo.stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl border border-white/10 text-center relative overflow-hidden group hover:border-brand-purple/40 transition-colors"
            >
              <div className="text-3xl sm:text-4xl font-extrabold gradient-text font-mono mb-1">
                {stat.value}{stat.suffix}
              </div>
              <p className="text-slate-400 light:text-slate-600 text-xs font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
