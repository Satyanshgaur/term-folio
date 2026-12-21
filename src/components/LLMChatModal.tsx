import React, { useState, useRef, useEffect } from 'react';

interface LLMChatModalProps {
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

const SUGGESTED_PROMPTS = [
  "What does Satyansh do?",
  "What did he build at Cimplifie?",
  "Which competitions has he won?",
  "What is he doing right now?"
];

const createMessage = (sender: 'user' | 'assistant', text: string): ChatMessage => ({
  id: `${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
  sender,
  text,
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
});

export const LLMChatModal: React.FC<LLMChatModalProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hi, I answer questions about Satyansh: his work, projects, competitions and what he is doing now. I only know what is on this site.",
      timestamp: 'SYSTEM'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (queryText?: string) => {
    const textToSend = (queryText || input).trim();
    if (!textToSend || isLoading) return;

    const userMsg = createMessage('user', textToSend);
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // First attempt the serverless backend
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: textToSend
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.response) {
          setMessages((prev) => [
            ...prev,
            createMessage('assistant', data.response)
          ]);
          setIsLoading(false);
          return;
        }
      }
      const data = await response.json().catch(() => null);
      throw new Error(data?.error || `The assistant answered ${response.status}.`);
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'The assistant is unavailable.';
      setMessages((prev) => [
        ...prev,
        createMessage('assistant', `${reason} You can also email satyanshgaur0@gmail.com.`)
      ]);
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in font-sans"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-3xl h-[85vh] rounded-3xl bg-[#080a0f]/95 border border-white/10 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.98),_0_0_60px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-[#e2e8f0]"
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
            <div className="flex items-center gap-2 ml-4">
              <span className="w-2 h-2 rounded-full bg-[#FFDE59] animate-pulse shadow-[0_0_8px_#FFDE59]" />
              <span className="font-mono text-xs text-white/50 tracking-wider uppercase font-semibold">
                ask // about Satyansh
              </span>
            </div>
          </div>

          <span className="font-mono text-[10px] text-[#FFDE59]/70 uppercase tracking-widest bg-[#FFDE59]/10 px-2 py-0.5 rounded border border-[#FFDE59]/20">
            Online // SM_86
          </span>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 terminal-scroll">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-center gap-2 mb-1 px-1">
                <span className="font-mono text-[10px] uppercase text-white/30 tracking-wider">
                  {msg.sender === 'user' ? 'You' : 'Assistant'}
                </span>
                <span className="font-mono text-[9px] text-white/20">{msg.timestamp}</span>
              </div>
              <div 
                className={`p-4 rounded-2xl max-w-[88%] sm:max-w-[80%] text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#FFDE59]/15 border border-[#FFDE59]/30 text-white shadow-[0_4px_15px_rgba(255,222,89,0.1)]'
                    : 'bg-white/[0.04] border border-white/[0.08] text-[#e2e8f0] shadow-lg whitespace-pre-wrap'
                }`}
                style={{
                  textShadow: '0 1px 3px rgba(0,0,0,0.8)'
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3 p-4 bg-white/[0.02] border border-white/5 rounded-2xl w-fit">
              <span className="w-2 h-2 rounded-full bg-[#FFDE59] animate-ping" />
              <span className="font-mono text-xs text-white/40 tracking-wider">Analyzing project telemetry...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 sm:px-6 py-2 border-t border-white/[0.06] bg-white/[0.01] flex gap-2 overflow-x-auto terminal-scroll shrink-0">
          {SUGGESTED_PROMPTS.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSend(prompt)}
              className="text-[11px] font-mono whitespace-nowrap px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-[#FFDE59]/15 border border-white/[0.08] hover:border-[#FFDE59]/30 text-white/60 hover:text-[#FFDE59] transition-all shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 sm:p-6 bg-black/40 border-t border-white/[0.08] flex gap-3 shrink-0"
        >
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about his work, projects or competitions..."
            className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FFDE59]/50 focus:bg-white/[0.07] transition-all font-sans"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-5 py-3 bg-[#FFDE59] hover:bg-[#ffe37d] disabled:opacity-30 disabled:hover:bg-[#FFDE59] text-black font-bold rounded-xl transition-all flex items-center justify-center shadow-[0_0_20px_rgba(255,222,89,0.3)] cursor-pointer"
            title="Send"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">send</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default LLMChatModal;
