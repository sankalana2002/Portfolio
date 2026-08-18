import React, { useState } from 'react';
import { skillsData } from '../data/portfolioData';
import {
  Code, Coffee, Terminal, Cpu, Atom, Layout, Palette, Wind, FileCode,
  Server, Layers, Database, HardDrive, GitBranch, Send, PenTool, Image,
  Globe, ShieldCheck, Wrench, CheckCircle2
} from 'lucide-react';

const iconMap = {
  Coffee, Code, Terminal, Cpu, Atom, Layout, Palette, Wind, FileCode,
  Server, Layers, Database, HardDrive, GitBranch, Send, Figma: PenTool, Image,
  Globe, ShieldCheck
};

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = skillsData.skills.filter(skill =>
    activeCategory === 'all' ? true : skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/40 light:bg-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-mono mb-4">
            <Wrench className="w-3.5 h-3.5" />
            <span>Technical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100 light:text-slate-900 font-sans mb-4">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Comprehensive skill set across programming languages, web engineering, databases, and IT infrastructure.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {skillsData.categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-brand-blue via-brand-purple to-brand-cyan text-white shadow-lg shadow-brand-blue/20 scale-105'
                  : 'glass-card text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900 border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid with Animated Meters & Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => {
            const IconComponent = iconMap[skill.icon] || Code;
            return (
              <div
                key={index}
                className="glass-card p-6 rounded-2xl border border-white/10 hover:border-brand-cyan/40 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${skill.color} p-0.5 shadow-md`}>
                      <div className="w-full h-full bg-[#0B0F19] rounded-[10px] flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-100 light:text-slate-900 text-base group-hover:text-brand-cyan transition-colors">
                        {skill.name}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                        {skill.category}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-brand-purple">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress Bar Container */}
                <div className="w-full h-2 bg-slate-800/80 light:bg-slate-200 rounded-full overflow-hidden border border-white/5">
                  <div
                    className={`h-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
