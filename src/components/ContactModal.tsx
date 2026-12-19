import React, { useState } from 'react';

interface ContactModalProps {
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ onClose }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const socials = [
    {
      id: 'x',
      platform: 'X / Twitter',
      handle: '@GaurSatyansh',
      url: 'https://x.com/GaurSatyansh',
      icon: 'public',
      tag: 'Posts & Thoughts',
      desc: 'Thoughts on philosophy, art, politics, hardware, and larping.',
      color: 'hover:border-[#FFDE59]/50 hover:bg-[#FFDE59]/5',
      badge: 'Active'
    },
    {
      id: 'github',
      platform: 'GitHub',
      handle: 'github.com/Satyanshgaur',
      url: 'https://github.com/Satyanshgaur',
      icon: 'code',
      tag: 'Source Repositories',
      desc: 'PEFT-Benchmarking, RainCast, CommuneOS, RecalNet, CUDA kernels.',
      color: 'hover:border-white/40 hover:bg-white/5',
      badge: 'Open Source'
    },
    {
      id: 'linkedin',
      platform: 'LinkedIn',
      handle: 'in/satyansh-gaur',
      url: 'https://www.linkedin.com/in/satyansh-gaur-2b1b05370',
      icon: 'badge',
      tag: 'Professional Network',
      desc: 'Inference and Systems Engineer | 2x Hackathon winner | SE Intern.',
      color: 'hover:border-[#82aaff]/50 hover:bg-[#82aaff]/5',
      badge: 'Connect'
    },
    {
      id: 'kaggle',
      platform: 'Kaggle',
      handle: 'kaggle.com/satyanshgaur1',
      url: 'https://www.kaggle.com/satyanshgaur1',
      icon: 'database',
      tag: 'Data & Competitions',
      desc: '2x Medalist • Atmospheric Rain Prediction Training Dataset.',
      color: 'hover:border-[#FFDE59]/40 hover:bg-[#FFDE59]/5',
      badge: '2x Medals'
    },
    {
      id: 'email',
      platform: 'Email (Direct)',
      handle: 'satyanshgaur0@gmail.com',
      url: 'mailto:satyanshgaur0@gmail.com',
      icon: 'mail',
      tag: 'Primary Inbox',
      desc: 'Open for systems engineering, HPC research, and high-impact roles.',
      color: 'hover:border-[#28c840]/50 hover:bg-[#28c840]/5',
      badge: 'Direct'
    },
    {
      id: 'resume',
      platform: 'Official Resume PDF',
      handle: 'Satyansh_Gaur_CV.pdf',
      url: '/resume.pdf',
      icon: 'description',
      tag: 'Verified Document',
      desc: 'Latest updated curriculum vitae with academic and project track record.',
      color: 'hover:border-[#c792ea]/50 hover:bg-[#c792ea]/5',
      badge: 'PDF'
    }
  ];

  return (
    <div 
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in font-sans"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-3xl max-h-[88vh] rounded-3xl bg-[#080a0f]/95 border border-white/10 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.98),_0_0_60px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-[#e2e8f0]"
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
              Contacts.app // Socials & Communications
            </span>
          </div>

          <span className="font-mono text-[10px] text-[#28c840] tracking-widest uppercase bg-[#28c840]/10 px-2.5 py-1 rounded border border-[#28c840]/20 flex items-center gap-1.5 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#28c840] animate-pulse" />
            <span>AVAILABLE</span>
          </span>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 terminal-scroll bg-black/20">
          {/* Header */}
          <div className="flex items-center gap-5 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#FFDE59]/40 p-0.5 shrink-0 bg-white/5 shadow-[0_0_20px_rgba(255,222,89,0.2)]">
              <img 
                src="/photos/satyansh.jpeg" 
                alt="Satyansh Gaur" 
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight uppercase">
                Satyansh Gaur
              </h2>
              <p className="font-mono text-xs text-[#FFDE59] tracking-wider uppercase font-semibold">
                Inference & Systems Engineer • New Delhi, India
              </p>
              <p className="text-xs text-white/50 font-light">
                "Contact me if that kind of thing interests you. Or plumbing services soon."
              </p>
            </div>
          </div>

          {/* Social Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {socials.map((s) => (
              <div
                key={s.id}
                className={`p-4 rounded-2xl bg-[#0c0e14]/90 border border-white/[0.08] transition-all duration-200 flex flex-col justify-between group shadow-lg ${s.color}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-[#FFDE59]">
                        {s.icon}
                      </span>
                      <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                        {s.platform}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded border border-white/5">
                      {s.badge}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-[#FFDE59]/90 font-medium truncate mb-1">
                    {s.handle}
                  </p>
                  <p className="text-xs text-white/40 leading-relaxed font-light line-clamp-2">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between">
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono font-bold text-white hover:text-[#FFDE59] flex items-center gap-1 transition-colors"
                  >
                    <span>Open</span>
                    <span aria-hidden="true" className="material-symbols-outlined text-[14px]">open_in_new</span>
                  </a>

                  <button
                    onClick={() => copyToClipboard(s.url.startsWith('mailto:') ? s.handle : s.url, s.id)}
                    className="text-[11px] font-mono text-white/40 hover:text-white flex items-center gap-1 transition-colors px-2 py-0.5 rounded hover:bg-white/5"
                    title="Copy to clipboard"
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-[14px]">
                      {copiedKey === s.id ? 'check' : 'content_copy'}
                    </span>
                    <span>{copiedKey === s.id ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Plumbing Easter Egg Banner */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="material-symbols-outlined text-amber-400 text-2xl">plumbing</span>
              <div>
                <p className="text-xs font-bold text-amber-300 uppercase font-mono">Emergency Plumbing Hotline</p>
                <p className="text-[11px] text-amber-200/60 font-light">Affordable rates across NCR. Say tuned for official launch.</p>
              </div>
            </div>
            <span className="text-[10px] font-mono text-amber-400/80 bg-amber-500/10 px-2 py-1 rounded border border-amber-500/20 font-bold shrink-0">
              COMING SOON
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
