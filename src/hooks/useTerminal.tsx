import React, { useState, useCallback } from 'react';
import { blogs } from '../data/blogs';
import {
  About, Article, Contact, Help, Now, Projects, Record, Resume, Skills, Timeline, Welcome, Work, Writing,
} from '../components/Terminal/outputs';
import { COMMANDS, type Run } from '../components/Terminal/commands';

export interface TerminalLine {
  type: 'input' | 'output' | 'error' | 'info';
  content: string | ((run: Run) => React.ReactNode);
}

export const COMMAND_NAMES = [...COMMANDS.map(([n]) => n.split(' ')[0]), 'read', 'banner'];

const welcome: TerminalLine = { type: 'output', content: (run) => <Welcome run={run} /> };

// Answers from /api/ask come back as plain text; errors say what actually went wrong.
async function askAI(question: string): Promise<{ ok: boolean; text: string }> {
  try {
    const res = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.response) return { ok: true, text: data.response };
    if (data?.error) return { ok: false, text: data.error };
    return { ok: false, text: `The AI endpoint answered ${res.status} with no message.` };
  } catch {
    return { ok: false, text: 'Could not reach /api/ask. Check your connection, or email me instead.' };
  }
}

export const useTerminal = (onExit?: () => void) => {
  const [history, setHistory] = useState<TerminalLine[]>([welcome]);

  const addLine = useCallback((line: TerminalLine) => setHistory((prev) => [...prev, line]), []);
  const out = useCallback((node: (run: Run) => React.ReactNode) => addLine({ type: 'output', content: node }), [addLine]);

  const executeCommand = useCallback(
    async (raw: string) => {
      const input = raw.trim();
      if (!input) return;
      const [first, ...rest] = input.split(/\s+/);
      const name = first.toLowerCase();
      const arg = rest.join(' ');

      addLine({ type: 'input', content: input });

      switch (name) {
        case 'help':
        case '?':
          out((run) => <Help run={run} />);
          break;
        case 'banner':
        case 'welcome':
          addLine(welcome);
          break;
        case 'about':
        case 'whoami':
        case 'who':
          out(() => <About />);
          break;
        case 'now':
          out(() => <Now />);
          break;
        case 'work':
          out(() => <Work />);
          break;
        case 'projects':
        case 'repos':
          out(() => <Projects />);
          break;
        case 'record':
          out(() => <Record />);
          break;
        case 'timeline':
          out(() => <Timeline />);
          break;
        case 'writing':
        case 'blogs':
          out((run) => <Writing run={run} />);
          break;
        case 'read':
        case 'blog': {
          const b = blogs.find((x) => x.id === arg.toLowerCase());
          if (b) out(() => <Article id={b.id} />);
          else addLine({ type: 'error', content: `read: usage: read <id>. ids: ${blogs.map((x) => x.id).join(', ')}` });
          break;
        }
        case 'skills':
        case 'stack':
          out(() => <Skills />);
          break;
        case 'contact':
        case 'links':
        case 'email':
          out(() => <Contact />);
          break;
        case 'resume':
        case 'cv':
          window.open('/resume.pdf', '_blank', 'noopener');
          out(() => <Resume />);
          break;
        case 'ask': {
          if (!arg) {
            addLine({ type: 'error', content: 'ask: usage: ask <question>   e.g. ask what did you build at Cimplifie?' });
            break;
          }
          addLine({ type: 'info', content: 'thinking...' });
          const r = await askAI(arg);
          addLine(r.ok ? { type: 'output', content: () => <span className="tm-pre">{r.text}</span> } : { type: 'error', content: `ask: ${r.text}` });
          break;
        }
        case 'gui':
        case 'exit':
        case 'windows':
          if (onExit) onExit();
          break;
        case 'clear':
        case 'cls':
          setHistory([]);
          break;
        default:
          addLine({ type: 'error', content: `${name}: command not found. Type 'help'.` });
      }
    },
    [addLine, out, onExit],
  );

  return { history, executeCommand };
};
