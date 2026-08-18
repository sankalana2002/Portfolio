import React from 'react';
import { servicesData } from '../data/portfolioData';
import { Globe, Code, PenTool, Cpu, Wrench, ArrowRight, Sparkles } from 'lucide-react';

const iconMap = {
  Globe,
  Code,
  Figma: PenTool,
  Cpu,
  Wrench
};

export const Services = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/30 text-brand-purple text-xs font-mono mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>What I Deliver</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100 light:text-slate-900 font-sans mb-4">
            Services & <span className="gradient-text">Solutions</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Professional digital services tailored for startups, businesses, and academic collaborators.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, idx) => {
            const IconComp = iconMap[service.icon] || Code;
            return (
              <div
                key={idx}
                className="glass-card p-8 rounded-3xl border border-white/10 hover:border-brand-blue/50 hover:-translate-y-2 transition-all duration-300 shadow-xl group flex flex-col justify-between"
              >
                <div>
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${service.color} p-0.5 mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                    <div className="w-full h-full bg-[#0B0F19] rounded-[14px] flex items-center justify-center">
                      <IconComp className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-100 light:text-slate-900 mb-3 group-hover:text-brand-cyan transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-300 light:text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-brand-cyan group-hover:text-brand-purple transition-colors"
                >
                  <span>Request Solution</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
