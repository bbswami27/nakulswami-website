import React, { useState } from 'react';
import { projectsData } from '../data/projectsData';
import ProjectModal from './ProjectModal';
import { 
  CheckCircle2, 
  Clock, 
  Rocket, 
  ExternalLink, 
  Github, 
  Search, 
  ArrowRight, 
  Sparkles,
  Layers,
  Activity
} from 'lucide-react';

export default function Projects({ darkMode }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  // Filter projects based on tab & search query
  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
    const matchesSearch = 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const categoryTabs = [
    { id: 'all', label: 'All Projects', icon: Layers, count: projectsData.length },
    { id: 'completed', label: 'Completed', icon: CheckCircle2, count: projectsData.filter(p => p.category === 'completed').length },
    { id: 'ongoing', label: 'Ongoing', icon: Activity, count: projectsData.filter(p => p.category === 'ongoing').length },
    { id: 'upcoming', label: 'Upcoming / Coming Soon', icon: Rocket, count: projectsData.filter(p => p.category === 'upcoming').length },
  ];

  return (
    <section id="projects" className={`py-20 relative ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
            darkMode ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' : 'bg-brand-100 text-brand-700'
          }`}>
            <Sparkles className="w-4 h-4 text-brand-500" />
            <span>Portfolio Showcase</span>
          </div>
          
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Featured Projects & Case Studies
          </h2>
          
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Browse through completed web applications, active ongoing builds, and upcoming digital concepts crafted by Nakul Swami.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-800/60">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 w-full md:w-auto">
            {categoryTabs.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-600 to-cyan-500 text-white shadow-lg shadow-brand-500/25 scale-105'
                      : darkMode
                        ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <TabIcon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-700/50 text-slate-300'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by title or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border outline-none transition-all ${
                darkMode
                  ? 'bg-slate-800/80 border-slate-700 text-white focus:border-brand-500'
                  : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-brand-500'
              }`}
            />
          </div>

        </div>

        {/* Projects Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-slate-400 text-lg font-medium">No projects found matching your filter criteria.</p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-semibold hover:bg-brand-500"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className={`group rounded-3xl overflow-hidden transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 ${
                  darkMode
                    ? 'glass-card border border-slate-800 hover:border-slate-700 shadow-xl'
                    : 'bg-white border border-slate-200/80 shadow-lg hover:shadow-2xl'
                }`}
              >
                <div>
                  {/* Image & Status Badge */}
                  <div className="relative h-52 overflow-hidden bg-slate-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                    {/* Status Badge */}
                    <div className="absolute top-4 left-4">
                      {project.category === 'completed' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/90 text-white shadow-md backdrop-blur-md">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Completed</span>
                        </span>
                      )}

                      {project.category === 'ongoing' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/90 text-white shadow-md backdrop-blur-md animate-pulse">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Ongoing ({project.progress}%)</span>
                        </span>
                      )}

                      {project.category === 'upcoming' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/90 text-white shadow-md backdrop-blur-md">
                          <Rocket className="w-3.5 h-3.5" />
                          <span>Upcoming / Coming Soon</span>
                        </span>
                      )}
                    </div>

                    {/* Type tag */}
                    <div className="absolute bottom-3 left-4">
                      <span className="text-xs font-semibold text-slate-200 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-700">
                        {project.type}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className={`text-xl font-bold mb-1 group-hover:text-brand-400 transition-colors ${
                        darkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                        {project.title}
                      </h3>
                      <p className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        Client: {project.client}
                      </p>
                    </div>

                    <p className={`text-sm line-clamp-2 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      {project.description}
                    </p>

                    {/* Progress Bar if Ongoing */}
                    {project.category === 'ongoing' && (
                      <div className="space-y-1.5 pt-2">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-amber-500">Development Progress</span>
                          <span className={darkMode ? 'text-white' : 'text-slate-900'}>{project.progress}%</span>
                        </div>
                        <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                          <div
                            className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full transition-all duration-1000"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <p className={`text-[11px] font-medium pt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                          Stage: {project.statusStage}
                        </p>
                      </div>
                    )}

                    {/* Expected Date if Upcoming */}
                    {project.category === 'upcoming' && (
                      <div className={`p-3 rounded-xl border flex items-center justify-between text-xs font-semibold ${
                        darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'
                      }`}>
                        <span className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Expected Start:</span>
                        <span className="font-bold text-cyan-500">{project.expectedStart}</span>
                      </div>
                    )}

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium ${
                            darkMode
                              ? 'bg-slate-800 text-brand-300 border border-slate-700'
                              : 'bg-slate-100 text-slate-700 border border-slate-200'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer / Action */}
                <div className="p-6 pt-0 flex items-center gap-3">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs text-white bg-slate-800 hover:bg-brand-600 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>View Project Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-brand-500/20 text-brand-400 hover:bg-brand-500 hover:text-white transition-colors"
                      title="Visit Live Site"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Modal Popup */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            darkMode={darkMode}
          />
        )}

      </div>
    </section>
  );
}
