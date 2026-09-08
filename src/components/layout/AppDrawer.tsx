import React from 'react';
import { useNavigate } from 'react-router-dom';

interface AppDrawerProps {
  onOpenProjects: () => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
  onOpenLLM: () => void;
  onOpenContact: () => void;
  onOpenSnake: () => void;
  onOpenMinddump?: () => void;
  activeApp?: 'projects' | 'resume' | 'terminal' | 'llm' | 'contact' | 'snake' | 'minddump' | null;
}

export const AppDrawer: React.FC<AppDrawerProps> = ({
  onOpenProjects,
  onOpenResume,
  onOpenTerminal,
  onOpenLLM,
  onOpenContact,
  onOpenSnake,
  onOpenMinddump,
  activeApp = null,
}) => {
  const navigate = useNavigate();
  const apps = [
    {
      id: 'projects',
      label: 'Projects',
      sublabel: 'Visual Archive',
      onClick: onOpenProjects,
      gradient: 'from-blue-700 via-indigo-600 to-cyan-400',
      shadowColor: 'rgba(59, 130, 246, 0.4)',
      icon: 'grid_view',
      indicatorColor: '#60a5fa',
    },
    {
      id: 'resume',
      label: 'Resume',
      sublabel: 'CV & Dossier',
      onClick: onOpenResume,
      gradient: 'from-amber-600 via-orange-500 to-rose-500',
      shadowColor: 'rgba(245, 158, 11, 0.4)',
      icon: 'badge',
      indicatorColor: '#fbbf24',
    },
    {
      id: 'terminal',
      label: 'Terminal',
      sublabel: 'workspace.sh',
      onClick: onOpenTerminal,
      gradient: 'from-zinc-950 via-neutral-900 to-zinc-800',
      border: 'border border-white/25',
      shadowColor: 'rgba(255, 222, 89, 0.3)',
      icon: 'terminal',
      iconColor: 'text-[#FFDE59]',
      indicatorColor: '#FFDE59',
    },
    {
      id: 'llm',
      label: 'Projects AI',
      sublabel: 'Neural Link Chat',
      onClick: onOpenLLM,
      gradient: 'from-purple-600 via-fuchsia-600 to-pink-500',
      shadowColor: 'rgba(217, 70, 239, 0.4)',
      icon: 'smart_toy',
      indicatorColor: '#f472b6',
    },
    {
      id: 'minddump',
      label: 'Minddump',
      sublabel: 'satyansh.indevs.in/minddump',
      onClick: onOpenMinddump || (() => navigate('/minddump')),
      gradient: 'from-violet-700 via-purple-600 to-amber-400',
      shadowColor: 'rgba(168, 85, 247, 0.45)',
      icon: 'psychology',
      indicatorColor: '#c084fc',
    },
    {
      id: 'contact',
      label: 'Contact',
      sublabel: 'Socials & Links',
      onClick: onOpenContact,
      gradient: 'from-emerald-600 via-teal-600 to-cyan-500',
      shadowColor: 'rgba(16, 185, 129, 0.4)',
      icon: 'alternate_email',
      indicatorColor: '#34d399',
    },
    {
      id: 'snake',
      label: 'Retro Snake',
      sublabel: 'RAM Eater 1997',
      onClick: onOpenSnake,
      gradient: 'from-green-700 via-emerald-600 to-lime-400',
      shadowColor: 'rgba(132, 204, 22, 0.4)',
      icon: 'sports_esports',
      indicatorColor: '#a3e635',
    },
  ];

  return (
    <nav 
      aria-label="App Dock"
      className="fixed z-50 transition-all duration-300
        /* Desktop & Tablet: Docked on Left */
        sm:left-4 lg:left-6 sm:top-1/2 sm:-translate-y-1/2 sm:flex-col
        /* Mobile: Docked at Bottom Center */
        left-1/2 -translate-x-1/2 bottom-4 sm:bottom-auto sm:translate-x-0
        flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3
        rounded-3xl bg-[#090b10]/85 border border-white/[0.12]
        backdrop-blur-2xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.95),_0_0_40px_rgba(0,0,0,0.85),_inset_0_1px_0_rgba(255,255,255,0.12)]"
    >
      {apps.map((app) => {
        const isActive = activeApp === app.id;

        return (
          <div key={app.id} className="relative group">
            {/* The Squircle App Icon Button */}
            <button
              onClick={app.onClick}
              className={`relative w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-gradient-to-tr ${app.gradient} ${app.border || ''} 
                flex items-center justify-center cursor-pointer select-none transition-all duration-300
                transform hover:scale-125 sm:hover:translate-x-1.5 hover:-translate-y-1
                active:scale-95 shadow-lg overflow-hidden group`}
              style={{
                boxShadow: `0 8px 25px -4px ${app.shadowColor}, 0 2px 10px rgba(0,0,0,0.5)`,
              }}
              title={app.label}
            >
              {/* Gloss / Specular Top Layer */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/30 via-white/5 to-transparent pointer-events-none" />

              {/* Inner Radial Glow */}
              <div className="absolute -top-3 -left-3 w-10 h-10 bg-white/25 blur-sm rounded-full pointer-events-none" />

              {/* Vector Icon */}
              <span className={`material-symbols-outlined text-[24px] sm:text-[28px] ${app.iconColor || 'text-white'} drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] relative z-10 transition-transform group-hover:scale-110`}>
                {app.icon}
              </span>

              {/* Subtle active highlight overlay */}
              {isActive && (
                <div className="absolute inset-0 bg-white/20 rounded-2xl pointer-events-none" />
              )}
            </button>

            {/* Running / Active Indicator Dot */}
            <div 
              className={`absolute transition-all duration-300 rounded-full
                /* Desktop: Dot to the left */
                sm:-left-1.5 sm:top-1/2 sm:-translate-y-1/2 sm:w-1 sm:h-2.5
                /* Mobile: Dot at bottom */
                left-1/2 -translate-x-1/2 -bottom-1.5 w-2.5 h-1
                ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-50 group-hover:opacity-60'}`}
              style={{
                backgroundColor: app.indicatorColor,
                boxShadow: `0 0 8px ${app.indicatorColor}`,
              }}
            />

            {/* macOS Style Tooltip */}
            <div 
              className="absolute pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-200 z-50 whitespace-nowrap
                /* Desktop: Tooltip on right */
                sm:left-18 sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-2 sm:group-hover:translate-x-0
                /* Mobile: Tooltip above */
                left-1/2 -translate-x-1/2 -top-12 translate-y-2 group-hover:translate-y-0"
            >
              <div className="bg-[#090b10]/95 border border-white/20 text-white rounded-xl px-3 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.9),_0_0_20px_rgba(0,0,0,0.8)] backdrop-blur-xl flex flex-col items-start">
                <div className="flex items-center gap-1.5">
                  <span className="font-sans text-xs font-bold text-white tracking-tight">
                    {app.label}
                  </span>
                  <span className="font-mono text-[9px] text-[#FFDE59] uppercase tracking-wider font-semibold">
                    • app
                  </span>
                </div>
                <span className="font-mono text-[9px] text-white/50 tracking-wider">
                  {app.sublabel}
                </span>

                {/* Arrow pointer for Desktop (left arrow) */}
                <div className="hidden sm:block absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 bg-[#090b10] border-b border-l border-white/20 rotate-45" />
                {/* Arrow pointer for Mobile (bottom arrow) */}
                <div className="sm:hidden absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#090b10] border-b border-r border-white/20 rotate-45" />
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
};

export default AppDrawer;
