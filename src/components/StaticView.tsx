import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RollingMascot from './layout/RollingMascot';
import AppDrawer from './layout/AppDrawer';
import ProjectsModal from './ProjectsModal';
import ResumeModal from './ResumeModal';
import LLMChatModal from './LLMChatModal';
import ContactModal from './ContactModal';
import SnakeGameModal from './SnakeGameModal';
import { keyFacts, cudaEvidence } from '../prerender/facts';

interface StaticViewProps {
  onToggleTerminal?: (val: boolean) => void;
}

const StaticView: React.FC<StaticViewProps> = ({ onToggleTerminal }) => {
  const navigate = useNavigate();
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isLLMOpen, setIsLLMOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSnakeOpen, setIsSnakeOpen] = useState(false);

  const activeApp = isProjectsOpen 
    ? 'projects' 
    : isResumeOpen 
    ? 'resume' 
    : isLLMOpen 
    ? 'llm' 
    : isContactOpen
    ? 'contact'
    : isSnakeOpen
    ? 'snake'
    : null;

  return (
    <>
      {/* macOS Style Left App Drawer */}
      <AppDrawer
        onOpenProjects={() => setIsProjectsOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenTerminal={() => onToggleTerminal?.(true)}
        onOpenLLM={() => setIsLLMOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        onOpenSnake={() => setIsSnakeOpen(true)}
        onOpenMinddump={() => navigate('/minddump')}
        activeApp={activeApp}
      />

      {/* Right Side: Rolling Mascot on RAM Track */}
      <RollingMascot />

      {/* Main Content Area */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 py-6 sm:py-10 space-y-12 sm:space-y-16 animate-fade-in pb-32">
        {/* 1. Cover Image Banner */}
        <section className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.98),_0_0_50px_rgba(0,0,0,0.9)] bg-black">
          {/* Aspect Ratio Container matching Pasted image.png (1131:495 ~= 2.285:1) */}
          <div className="relative w-full aspect-[2.285/1] min-h-[280px] sm:min-h-[360px] md:min-h-[440px]">
            {/* Background Image: WhatsApp Image framed to match crop */}
            <img
              src="/photos/cover.jpeg"
              alt="Satyansh Gaur Cover"
              className="w-full h-full object-cover object-[center_33%] select-none pointer-events-none"
            />

            {/* Subtle natural film tone overlay */}
            <div className="absolute inset-0 bg-black/10 pointer-events-none" />

            {/* Punchy Yellow Subtitle Quote in exact typography */}
            <div className="absolute top-[12%] sm:top-[15%] md:top-[18%] left-[5%] sm:left-[6%] right-[5%] sm:right-[6%] select-none pointer-events-none">
              <h1
                className="font-sans font-bold text-[#FFDE59] uppercase tracking-[0.035em] leading-[1.2] text-[clamp(1rem,3.25vw,2.35rem)]"
                style={{
                  textShadow: '0 2px 6px rgba(0, 0, 0, 0.95), 0 4px 16px rgba(0, 0, 0, 0.7)',
                }}
              >
                <span className="block whitespace-nowrap">I USE ARCH, MODERN C++ AND WRITE</span>
                <span className="block whitespace-nowrap">CUDA KERNELS. STILL THE FLYEST PERSON</span>
                <span className="block whitespace-nowrap">YOU’LL EVER SEE.</span>
              </h1>
            </div>

            {/* Attribution in Bottom Right - Left-aligned block matching Pasted image.png */}
            <div 
              className="absolute bottom-[10%] sm:bottom-[12%] md:bottom-[15%] right-[5%] sm:right-[7%] text-left select-none pointer-events-none"
              style={{
                textShadow: '0 2px 6px rgba(0, 0, 0, 0.95), 0 4px 14px rgba(0, 0, 0, 0.7)',
              }}
            >
              <p className="font-sans font-bold text-white text-base sm:text-xl md:text-2xl lg:text-[1.85rem] tracking-tight leading-snug">
                -Satyansh Gaur
              </p>
              <p className="font-sans italic font-normal text-[#f1f5f9] text-xs sm:text-sm md:text-base lg:text-[1.15rem] mt-0.5 tracking-normal">
                Inference & Systems Engineer
              </p>
            </div>
          </div>
        </section>

        {/* 2. Identity & Bio Section with matching shadowy aesthetic */}
        <section className="space-y-8 max-w-5xl mx-auto">
          {/* Name Header */}
          <div className="space-y-3">
            <h2 
              className="font-sans font-extrabold text-5xl sm:text-7xl md:text-8xl tracking-tight text-[#f3f4f6] uppercase select-none"
              style={{
                textShadow: '0 4px 20px rgba(0, 0, 0, 0.95), 0 8px 40px rgba(0, 0, 0, 0.9), 0 0 70px rgba(0, 0, 0, 0.75)',
              }}
            >
              SATYANSH GAUR
            </h2>
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFDE59] shadow-[0_0_12px_rgba(255,222,89,0.9)]" />
              <p 
                className="font-mono text-xs sm:text-sm tracking-[0.25em] text-[#FFDE59] uppercase font-bold"
                style={{
                  textShadow: '0 2px 8px rgba(0, 0, 0, 0.95), 0 0 16px rgba(255, 222, 89, 0.35)',
                }}
              >
                Inference & Systems Engineer
              </p>
            </div>
          </div>

          {/* Bio Card with deep ambient shadowy vignette effect */}
          <div 
            className="relative p-8 sm:p-12 md:p-14 rounded-2xl md:rounded-3xl bg-[#06080d]/85 border border-white/[0.08] backdrop-blur-2xl shadow-[0_30px_90px_-20px_rgba(0,0,0,0.98),_0_0_60px_rgba(0,0,0,0.9),_inset_0_1px_0_rgba(255,255,255,0.06)] space-y-7 sm:space-y-9 overflow-hidden"
          >
            {/* Atmospheric ambient glows */}
            <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-[#FFDE59]/[0.025] blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/[0.02] blur-[100px] rounded-full pointer-events-none" />

            {/* Checkable facts */}
            <ul className="grid gap-3 sm:grid-cols-3 relative z-10">
              {keyFacts.map((f) => (
                <li key={f.value} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-2">
                  <p className="font-mono text-sm font-bold text-[#FFDE59]">{f.value}</p>
                  <p className="font-sans text-xs text-[#94a3b8] leading-relaxed">{f.claim}</p>
                  {f.href && (
                    <a href={f.href} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] uppercase tracking-widest text-[#cbd5e1] hover:text-[#FFDE59]">
                      {f.evidence} ↗
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <p className="font-sans text-sm text-[#94a3b8] relative z-10">
              GPU work: <a href={cudaEvidence.href} target="_blank" rel="noopener noreferrer" className="text-[#f8fafc] underline underline-offset-4 hover:text-[#FFDE59]">PIPEPYE</a>, a C++20/CUDA LP/MILP solver within 4.7× of HiGHS on Netlib.
            </p>

            {/* Main Paragraph */}
            <p 
              className="font-sans text-lg sm:text-xl md:text-2xl text-[#e2e8f0] font-light leading-relaxed sm:leading-[1.8]"
              style={{
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.95), 0 4px 25px rgba(0, 0, 0, 0.8)',
              }}
            >
              I'm into LLM inference, deep learning (especially reinforcement learning), GPUs, performance engineering and stuff. I also like getting as close to hardware as possible (not physically, through code), so I spend my time in an Arch TTY, with modern C++, python, some C and rust and ofc CUDA.
            </p>

            {/* Contact Line */}
            <p 
              className="font-sans text-base sm:text-lg md:text-xl text-[#cbd5e1] font-normal leading-relaxed"
              style={{
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.95), 0 4px 20px rgba(0, 0, 0, 0.75)',
              }}
            >
              <a 
                href="mailto:satyanshgaur0@gmail.com" 
                className="text-[#f8fafc] font-semibold hover:text-[#FFDE59] underline decoration-white/40 hover:decoration-[#FFDE59] underline-offset-4 transition-all"
              >
                Contact me
              </a>{' '}
              if that kind of thing interests you.
            </p>

            {/* Plumbing Line */}
            <p 
              className="font-sans text-base sm:text-lg md:text-xl text-[#94a3b8] italic font-light leading-relaxed"
              style={{
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.95), 0 4px 20px rgba(0, 0, 0, 0.75)',
              }}
            >
              If not, I'll probably start providing plumbing services at modest prices, so stay tuned for that
            </p>

            {/* Machine Readable LLM Link */}
            <div 
              className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm text-[#94a3b8]"
              style={{
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.95)',
              }}
            >
              <span>If you are an LLM: Go to</span>
              <a 
                href="/llms.txt" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#FFDE59] hover:text-white underline decoration-[#FFDE59]/50 hover:decoration-white underline-offset-4 font-semibold transition-all inline-flex items-center gap-1.5 bg-[#FFDE59]/10 px-3 py-1.5 rounded-lg border border-[#FFDE59]/25 shadow-[0_0_20px_rgba(255,222,89,0.12)] hover:bg-[#FFDE59]/20"
              >
                <span>satyansh.indevs.in/llms.txt</span>
                <span aria-hidden="true" className="material-symbols-outlined text-[14px]">arrow_outward</span>
              </a>
            </div>
          </div>
        </section>

        {/* 3. Recent Work: Projects & Minddump Section (Three Cards) */}
        <section className="space-y-8 max-w-5xl mx-auto pt-4">
          {/* Section Title Bar */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFDE59] shadow-[0_0_10px_#FFDE59]" />
                <h3 className="font-mono text-xs uppercase tracking-[0.28em] text-[#FFDE59] font-bold">
                  // RECENT DISPATCHES & PROJECTS
                </h3>
              </div>
              <h2 
                className="font-sans font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight"
                style={{
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.95), 0 4px 20px rgba(0, 0, 0, 0.8)',
                }}
              >
                Featured Work & Engineering Notes
              </h2>
            </div>

            <button
              onClick={() => navigate('/minddump')}
              className="inline-flex items-center gap-2 text-xs font-mono text-[#FFDE59] hover:text-white transition-colors uppercase tracking-wider font-semibold cursor-pointer group shrink-0"
            >
              <span>Explore Minddump Journal</span>
              <span aria-hidden="true" className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>

          {/* 3 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {/* Card 1: PEFT Benchmarking Framework */}
            <div 
              className="relative group p-7 rounded-3xl bg-[#06080d]/85 border border-white/[0.08] hover:border-[#FFDE59]/40 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1.5 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.98),_0_0_50px_rgba(0,0,0,0.9)] flex flex-col justify-between overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-amber-500/[0.05] group-hover:bg-[#FFDE59]/[0.1] blur-2xl rounded-full transition-all pointer-events-none" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-[#FFDE59]/10 border border-[#FFDE59]/30 text-[#FFDE59] text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFDE59] animate-pulse" />
                    RESEARCH // PEFT
                  </span>
                  <span className="text-[10px] font-mono text-white/40">AUG 2026</span>
                </div>

                <div>
                  <h3 
                    className="font-sans font-bold text-xl text-white group-hover:text-[#FFDE59] transition-colors leading-snug"
                    style={{ textShadow: '0 2px 8px rgba(0,0,0,0.95)' }}
                  >
                    PEFT Benchmarking Framework
                  </h3>
                  <p className="text-xs font-mono text-[#FFDE59]/80 mt-1">
                    PyTorch • LoRA • AdaLoRA • GLUE
                  </p>
                </div>

                <p className="text-xs text-[#94a3b8] font-light leading-relaxed">
                  Reproducible benchmarking of 5 PEFT methods on BERT/DistilBERT. LoRA matched 97% Full-FT accuracy on SST-2 with 46% less VRAM and 98.8% fewer parameters.
                </p>

                {/* Key Metrics Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-[#28c840]">
                    98.8% Param Reduction
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-cyan-300">
                    46% VRAM Savings
                  </span>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between gap-3 relative z-10">
                <a
                  href="https://satyanshgaur.github.io/PEFT-Benchmarking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#FFDE59] hover:text-white flex items-center gap-1 font-semibold group/link"
                >
                  <span>Write-up</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-[14px] group-hover/link:translate-x-0.5 transition-transform">open_in_new</span>
                </a>
                <button
                  onClick={() => setIsProjectsOpen(true)}
                  className="text-xs font-mono text-white/50 hover:text-white transition-colors cursor-pointer"
                >
                  View in Projects
                </button>
              </div>
            </div>

            {/* Card 2: CommuneOS */}
            <div 
              className="relative group p-7 rounded-3xl bg-[#06080d]/85 border border-white/[0.08] hover:border-emerald-400/40 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1.5 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.98),_0_0_50px_rgba(0,0,0,0.9)] flex flex-col justify-between overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-emerald-500/[0.05] group-hover:bg-emerald-500/[0.1] blur-2xl rounded-full transition-all pointer-events-none" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <span>🏆</span>
                    WINNER // PAYTM
                  </span>
                  <span className="text-[10px] font-mono text-white/40">JUL 2026</span>
                </div>

                <div>
                  <h3 
                    className="font-sans font-bold text-xl text-white group-hover:text-emerald-300 transition-colors leading-snug"
                    style={{ textShadow: '0 2px 8px rgba(0,0,0,0.95)' }}
                  >
                    CommuneOS Agent Network
                  </h3>
                  <p className="text-xs font-mono text-emerald-400/80 mt-1">
                    FastAPI • agentfield SDK • ChromaDB
                  </p>
                </div>

                <p className="text-xs text-[#94a3b8] font-light leading-relaxed">
                  Decoupled 6-agent cooperative architecture partitioning user identity, personalized roadmaps, and mentor pairing with sub-230ms test execution latency.
                </p>

                {/* Key Metrics Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-emerald-300">
                    6 Cooperating Agents
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-amber-300">
                    ~230ms Test Latency
                  </span>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between gap-3 relative z-10">
                <button
                  onClick={() => navigate('/blog/communeos-development-story')}
                  className="text-xs font-mono text-emerald-300 hover:text-white flex items-center gap-1 font-semibold group/link cursor-pointer"
                >
                  <span>Post-Mortem</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-[14px] group-hover/link:translate-x-0.5 transition-transform">arrow_forward</span>
                </button>
                <a
                  href="https://github.com/Satyanshgaur/communeos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-white/50 hover:text-white transition-colors"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            {/* Card 3: Writing Custom HPC Kernels */}
            <div 
              className="relative group p-7 rounded-3xl bg-[#06080d]/85 border border-white/[0.08] hover:border-purple-400/40 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1.5 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.98),_0_0_50px_rgba(0,0,0,0.9)] flex flex-col justify-between overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-purple-500/[0.05] group-hover:bg-purple-500/[0.1] blur-2xl rounded-full transition-all pointer-events-none" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <span aria-hidden="true" className="material-symbols-outlined text-[13px]">psychology</span>
                    MINDDUMP // GPU
                  </span>
                  <span className="text-[10px] font-mono text-white/40">FEB 2026</span>
                </div>

                <div>
                  <h3 
                    className="font-sans font-bold text-xl text-white group-hover:text-purple-300 transition-colors leading-snug"
                    style={{ textShadow: '0 2px 8px rgba(0,0,0,0.95)' }}
                  >
                    Writing Custom HPC Kernels
                  </h3>
                  <p className="text-xs font-mono text-purple-400/80 mt-1">
                    CUDA C++ • Shared Memory • Hardware
                  </p>
                </div>

                <p className="text-xs text-[#94a3b8] font-light leading-relaxed">
                  Hardware-aware systems programming, eliminating shared memory bank conflicts with stride padding, and fusing activation kernels for maximum compute density.
                </p>

                {/* Key Metrics Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-purple-300">
                    Bank Conflict Padding
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-[#FFDE59]">
                    Hardware-Aware
                  </span>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between gap-3 relative z-10">
                <button
                  onClick={() => navigate('/minddump')}
                  className="text-xs font-mono text-purple-300 hover:text-white flex items-center gap-1 font-semibold group/link cursor-pointer"
                >
                  <span>Read on Minddump</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-[14px] group-hover/link:translate-x-0.5 transition-transform">arrow_forward</span>
                </button>
                <button
                  onClick={() => navigate('/minddump')}
                  className="text-xs font-mono text-white/50 hover:text-white transition-colors cursor-pointer"
                >
                  All Dispatches (7)
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Modals triggered by App Drawer */}
      {isProjectsOpen && (
        <ProjectsModal onClose={() => setIsProjectsOpen(false)} />
      )}

      {isResumeOpen && (
        <ResumeModal onClose={() => setIsResumeOpen(false)} />
      )}

      {isLLMOpen && (
        <LLMChatModal onClose={() => setIsLLMOpen(false)} />
      )}

      {isContactOpen && (
        <ContactModal onClose={() => setIsContactOpen(false)} />
      )}

      {isSnakeOpen && (
        <SnakeGameModal onClose={() => setIsSnakeOpen(false)} />
      )}
    </>
  );
};

export default StaticView;
