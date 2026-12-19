import React from 'react';

interface ResumeModalProps {
  onClose: () => void;
}

const ResumeModal: React.FC<ResumeModalProps> = ({ onClose }) => {
  return (
    <div 
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in font-sans"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-4xl max-h-[88vh] rounded-3xl bg-[#080a0f]/95 border border-white/10 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.98),_0_0_60px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-[#e2e8f0]"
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
            <span className="font-mono text-xs text-white/40 tracking-wider uppercase ml-4">
              Resume.app // Satyansh_Gaur_CV.pdf
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a 
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 bg-[#FFDE59] text-black hover:bg-white transition-all rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 shadow-[0_0_15px_rgba(255,222,89,0.3)]"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[16px]">open_in_new</span>
              <span>Open Official PDF</span>
            </a>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-10 terminal-scroll bg-black/20">
          {/* Header Info */}
          <div className="border-b border-white/[0.08] pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white uppercase mb-1">
                Satyansh Gaur
              </h1>
              <p className="text-base font-mono text-[#FFDE59] font-medium tracking-wide">
                AI / ML Engineer & Systems Programmer
              </p>
              <p className="text-xs sm:text-sm text-white/50 mt-2 font-mono">
                Delhi, India • satyanshgaur0@gmail.com • satyansh.indevs.in
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2 shrink-0">
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-md text-[11px] font-mono font-semibold">
                  🏆 2x Hackathon Winner
                </span>
                <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 text-blue-300 rounded-md text-[11px] font-mono font-semibold">
                  🥇 2x Kaggle Medalist
                </span>
              </div>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-[#FFDE59] hover:underline flex items-center gap-1"
              >
                <span>View Raw PDF Document</span>
                <span aria-hidden="true" className="material-symbols-outlined text-[14px]">picture_as_pdf</span>
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFDE59] font-bold">
              // Education
            </h2>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-white">Guru Gobind Singh Indraprastha University</h3>
                <p className="text-xs text-white/70">B.Tech. — Computer Science and Engineering</p>
                <p className="text-[11px] text-white/40 mt-1 font-mono">Coursework: Deep Learning and Machine Learning Specialization, ML in Production (DeepLearning.AI)</p>
              </div>
              <div className="text-left sm:text-right font-mono">
                <span className="text-xs font-bold text-[#28c840] block">CGPA: 8.6 / 10</span>
                <span className="text-[11px] text-white/40">Expected 2028</span>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFDE59] font-bold">
              // Industry Experience
            </h2>
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <h3 className="text-base font-bold text-white">AI/ML Intern — Cimplifie</h3>
                  <p className="text-xs font-mono text-[#FFDE59]">Recommendation Systems & Real-Time Inference</p>
                </div>
                <span className="text-xs font-mono text-white/40">June – August 2026</span>
              </div>
              <ul className="text-xs sm:text-sm text-white/70 space-y-1.5 list-disc list-inside font-light">
                <li>Developed ML-driven recommendation systems using user behavior and interaction history to personalize website experiences.</li>
                <li>Designed scalable recommendation pipelines and ranking algorithms, integrating real-time inference services into production-facing applications.</li>
                <li>Evaluated recommendation behavior and iterated on model/ranking strategies to improve engagement, conversion and user experience.</li>
              </ul>
            </div>
          </div>

          {/* Research & AI Projects from Resume */}
          <div className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFDE59] font-bold">
              // Research & AI Projects
            </h2>
            
            <div className="space-y-4">
              {/* PEFT */}
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-sm font-bold text-white">Reproducible PEFT Benchmarking Framework</h3>
                  <span className="text-[11px] font-mono text-[#FFDE59]">Python, PyTorch, Hugging Face, PEFT</span>
                </div>
                <ul className="text-xs text-white/70 space-y-1 list-disc list-inside font-light">
                  <li>Benchmarked 5 PEFT methods across BERT/DistilBERT and 3 GLUE tasks over 3 seeds in a reproducible evaluation framework.</li>
                  <li>LoRA matched 97% of DistilBERT Full-FT accuracy on SST-2 while using 46% less VRAM and 98.8% fewer trainable parameters.</li>
                  <li>Identified task-dependent PEFT failures: LoRA/AdaLoRA/IA³ collapsed to 68.4% MRPC baseline, while BERT Prefix Tuning reached 73.1%.</li>
                </ul>
                <div className="pt-2 flex gap-4 text-xs font-mono">
                  <a href="https://satyanshgaur.github.io/PEFT-Benchmarking" target="_blank" rel="noopener noreferrer" className="text-[#FFDE59] hover:underline">Write-up ↗</a>
                  <a href="https://github.com/Satyanshgaur/PEFT-Benchmarking" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white">Code ↗</a>
                </div>
              </div>

              {/* RainCast */}
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-sm font-bold text-white">RainCast — Satellite Communication Rainfall Retrieval</h3>
                  <span className="text-[11px] font-mono text-[#FFDE59]">Python, NumPy, Numba, XGBoost, SGP4, ITU-R</span>
                </div>
                <ul className="text-xs text-white/70 space-y-1 list-disc list-inside font-light">
                  <li>Designed a physics-grounded ML research pipeline estimating rainfall intensity from satellite communication telemetry.</li>
                  <li>Systematically benchmarked XGBoost, MLP, and JCNs, identifying tracking error as dominant bottleneck (61.6% R² degradation beyond 0.05° jitter).</li>
                  <li>Achieved R² ≥ 0.996 across 10–30 GHz using physics-aware frequency features.</li>
                </ul>
                <div className="pt-2 flex gap-4 text-xs font-mono">
                  <a href="https://satyanshgaur.github.io/RainCast" target="_blank" rel="noopener noreferrer" className="text-[#FFDE59] hover:underline">Research Draft ↗</a>
                  <a href="https://github.com/Satyanshgaur/RainCast" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white">Code ↗</a>
                </div>
              </div>

              {/* OrbitOps */}
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-sm font-bold text-white">OrbitOps — Local Air Quality Prediction</h3>
                  <span className="text-[11px] font-mono text-[#28c840] font-bold">Winner: Elastic × Google Cloud Hackathon</span>
                </div>
                <p className="text-xs text-white/70 font-light">
                  Built and deployed a serverless AI environmental forecasting platform processing 7 days of hourly historical data (~168 observations/location) to generate 6-hour AQI forecasts with confidence intervals using dynamically trained Random Forest models.
                </p>
                <div className="pt-1 flex gap-4 text-xs font-mono">
                  <a href="https://vayu-watch-two.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[#FFDE59] hover:underline">Live Demo ↗</a>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFDE59] font-bold">
              // Technical Arsenal
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                <span className="text-white/40 block text-[10px] uppercase">ML / AI</span>
                <span className="text-white font-medium">PyTorch, Hugging Face, PEFT, XGBoost, scikit-learn</span>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                <span className="text-white/40 block text-[10px] uppercase">Languages</span>
                <span className="text-white font-medium">Python, C++, Rust, Bash</span>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                <span className="text-white/40 block text-[10px] uppercase">ML Systems</span>
                <span className="text-white font-medium">FastAPI, Docker, CUDA, Linux, Git</span>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                <span className="text-white/40 block text-[10px] uppercase">Tools & Frameworks</span>
                <span className="text-white font-medium">CMake, Streamlit, Three.js</span>
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-4 text-xs font-mono">
              <a href="https://github.com/Satyanshgaur" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white underline">GitHub</a>
              <a href="https://linkedin.com/in/satyansh-gaur-2b1b05370" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#82aaff] underline">LinkedIn</a>
              <a href="https://kaggle.com/satyanshgaur1" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#FFDE59] underline">Kaggle</a>
              <a href="https://x.com/GaurSatyansh" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white underline">X / Twitter</a>
            </div>

            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-4 py-2 bg-white/10 hover:bg-[#FFDE59] text-white hover:text-black font-mono text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-lg"
            >
              <span>Download Official PDF</span>
              <span aria-hidden="true" className="material-symbols-outlined text-[16px]">download</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
