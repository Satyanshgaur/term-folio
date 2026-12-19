import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import Card3DTilt from './layout/Card3DTilt';

interface ProjectsModalProps {
  onClose: () => void;
}

const ProjectsModal: React.FC<ProjectsModalProps> = ({ onClose }) => {
  return (
    <div 
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in font-sans"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-6xl max-h-[88vh] rounded-3xl bg-[#080a0f]/95 border border-white/10 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.98),_0_0_60px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-[#e2e8f0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* macOS Window Title Bar */}
        <div className="h-14 bg-white/[0.03] border-b border-white/[0.08] px-6 flex items-center justify-between select-none shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <button 
                onClick={onClose}
                className="w-3.5 h-3.5 rounded-full bg-[#ff5f57] hover:brightness-110 flex items-center justify-center transition-all group"
                title="Close"
              >
                <span className="opacity-0 group-hover:opacity-100 text-[9px] text-black font-bold">✕</span>
              </button>
              <div className="w-3.5 h-3.5 rounded-full bg-[#febc2e]" />
              <div className="w-3.5 h-3.5 rounded-full bg-[#28c840]" />
            </div>
            <span className="font-mono text-xs text-white/50 tracking-wider uppercase ml-4">
              Projects.app // Systems Archive
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FFDE59] animate-pulse" />
            <span className="font-mono text-[10px] text-[#FFDE59] tracking-widest uppercase font-semibold">
              {projects.length} SYSTEMS DEPLOYED
            </span>
          </div>
        </div>
        
        {/* Projects Grid Container */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 terminal-scroll bg-black/30">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project) => (
              <Card3DTilt key={project.id} className="h-full">
                <div className="group relative p-6 bg-[#0c0e14]/90 border border-white/[0.08] rounded-2xl overflow-hidden hover:border-[#FFDE59]/40 transition-all flex flex-col h-full shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:shadow-[0_15px_40px_rgba(255,222,89,0.1)]">
                  {/* Project Image Header */}
                  {project.image && (
                    <div className="w-full h-40 mb-5 rounded-xl overflow-hidden border border-white/10 relative bg-black/60">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85 group-hover:opacity-100" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    </div>
                  )}

                  <div className="relative z-10 space-y-3.5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFDE59] font-bold">
                        // {project.tags[0]}
                      </span>
                      {project.metrics?.[0] && (
                        <span className="text-white/60 font-mono text-[10px] uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded border border-white/10">
                          {project.metrics[0].value}
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white uppercase tracking-tight group-hover:text-[#FFDE59] transition-colors mb-1.5">
                        {project.title}
                      </h3>
                      <p className="text-white/50 text-xs leading-relaxed line-clamp-3 font-light">
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-white/[0.06]">
                      <Link 
                        to={`/projects/${project.id}`} 
                        className="text-xs font-mono font-bold uppercase tracking-wider text-[#FFDE59] hover:text-white flex items-center gap-1 transition-colors"
                        onClick={onClose}
                      >
                        <span>Analyze System</span>
                        <span aria-hidden="true" className="material-symbols-outlined text-[14px]">arrow_forward</span>
                      </Link>
                      {project.githubUrl && (
                        <a 
                          href={project.githubUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-white/40 hover:text-white transition-colors"
                          title="View Source"
                        >
                          <span aria-hidden="true" className="material-symbols-outlined text-[18px]">code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Card3DTilt>
            ))}
          </div>
        </div>

        {/* Modal Footer Bar */}
        <div className="px-6 py-3.5 bg-black/60 border-t border-white/[0.08] flex justify-between items-center text-[10px] font-mono text-white/40 uppercase tracking-[0.25em] shrink-0">
          <div>Kernel Memory State: Synchronized</div>
          <div className="flex gap-4 items-center">
            <span>Buffer Integrity: 100%</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#28c840] animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsModal;
