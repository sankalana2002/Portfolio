import React, { useState } from 'react';
import { projectsData } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { FolderGit2, ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';
import { Github } from './BrandIcons';

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Applications' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'blockchain', label: 'Blockchain' },
  ];

  const filteredProjects = projectsData.filter(proj =>
    activeFilter === 'all' ? true : proj.category === activeFilter
  );

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-brand-blue text-xs font-mono mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Portfolio Highlights</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100 light:text-slate-900 font-sans mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Showcasing real-world web applications, mobile tools, and blockchain engineering projects.
          </p>
        </div>

        {/* Project Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-5 py-2 rounded-full text-xs font-medium transition-all duration-300 ${
                activeFilter === tab.id
                  ? 'bg-gradient-to-r from-brand-blue via-brand-purple to-brand-cyan text-white shadow-lg shadow-brand-blue/20 scale-105'
                  : 'glass-card text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900 border border-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-brand-purple/50 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col group"
            >
              {/* Card Banner Preview */}
              <div className={`w-full h-48 sm:h-56 bg-gradient-to-tr ${project.imageGradient} p-6 flex flex-col justify-between relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-black/40 text-brand-cyan text-xs font-mono border border-brand-cyan/30 backdrop-blur-md">
                    {project.badge}
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors backdrop-blur-md"
                      aria-label="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-brand-cyan transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-200 text-xs font-mono mt-0.5 opacity-90">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              {/* Card Content Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-slate-300 light:text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-slate-900/60 light:bg-slate-200 text-slate-300 light:text-slate-700 text-[11px] font-mono border border-white/10 light:border-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2.5 py-1 rounded-lg bg-slate-900/40 text-slate-400 text-[11px] font-mono">
                      +{project.technologies.length - 4} more
                    </span>
                  )}
                </div>

                {/* Card Action Button */}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full py-3 rounded-xl bg-slate-800/80 light:bg-slate-200 hover:bg-gradient-to-r hover:from-brand-blue hover:to-brand-purple text-slate-200 light:text-slate-800 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 border border-white/10 transition-all duration-200 group-hover:shadow-md"
                >
                  <span>Explore Project Architecture & Features</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Project Detail Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </section>
  );
};
