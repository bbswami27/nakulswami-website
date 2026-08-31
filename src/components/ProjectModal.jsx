import React from 'react';
import { X, ExternalLink, Github, CheckCircle2, Clock, Rocket, Sparkles, Layers, Calendar, User, ArrowRight } from 'lucide-react';

export default function ProjectModal({ project, onClose, darkMode }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fadeIn">
      
      {/* Modal Card Container */}
      <div
        className={`relative w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl transition-all border my-8 ${
          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-950/80 text-white hover:bg-red-600 transition-colors shadow-lg"
          title="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Banner */}
        <div className="relative h-64 sm:h-72 bg-slate-950">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

          {/* Banner Overlays */}
          <div className="absolute bottom-6 left-6 right-6 space-y-2">
            <div className="flex items-center gap-2">
              {project.category === 'completed' && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white shadow">
                  Completed Project
                </span>
              )}
              {project.category === 'ongoing' && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-white shadow">
                  Ongoing ({project.progress}% Complete)
                </span>
              )}
              {project.category === 'upcoming' && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500 text-white shadow">
                  Upcoming Project Concept
                </span>
              )}
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800/90 text-slate-200 border border-slate-700">
                {project.type}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {project.title}
            </h2>
            
            <div className="flex items-center gap-4 text-xs text-slate-300">
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-brand-400" /> Client: {project.client}
              </span>
              {project.completionDate && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-brand-400" /> Completed: {project.completionDate}
                </span>
              )}
              {project.estimatedCompletion && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" /> Est. Delivery: {project.estimatedCompletion}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Overview */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-400 mb-2">
              Project Summary
            </h3>
            <p className={`text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              {project.description}
            </p>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-400 mb-2">
              Technologies & Frameworks
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    darkMode ? 'bg-slate-800 text-brand-300 border border-slate-700' : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Highlights */}
          {project.highlights && (
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-400 mb-3">
                Key Features & Architectural Highlights
              </h3>
              <ul className="space-y-2">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Metrics if Completed */}
          {project.metrics && (
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-400 mb-3">
                Delivered Business Results
              </h3>
              <div className="grid sm:grid-cols-3 gap-3">
                {project.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl text-center border font-bold text-xs ${
                      darkMode
                        ? 'bg-slate-800/80 border-slate-700 text-emerald-400'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    }`}
                  >
                    {metric}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Milestones if Ongoing */}
          {project.milestones && (
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-3">
                Development Milestones
              </h3>
              <div className="space-y-2">
                {project.milestones.map((m, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl flex items-center justify-between text-xs font-medium border ${
                      m.completed
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-slate-800/60 border-slate-700 text-slate-400'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${m.completed ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                      {m.name}
                    </span>
                    <span className="font-bold">{m.completed ? 'Completed' : 'In Progress'}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-brand-600 to-cyan-500 hover:from-brand-500 shadow-md"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>

            <a
              href={`#contact?project=${encodeURIComponent(project.title)}`}
              onClick={onClose}
              className="inline-flex items-center gap-2 text-xs font-bold text-brand-400 hover:text-brand-300 underline underline-offset-4"
            >
              <span>Build A Similar Web Project With Me</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
