import React, { useState, useEffect, useRef } from 'react';
import { COMMAND_NAMES } from '../../hooks/useTerminal';
import { Prompt } from './TerminalHistory';

interface TerminalInputProps {
  onExecute: (command: string) => void;
}

const TerminalInput: React.FC<TerminalInputProps> = ({ onExecute }) => {
  const [input, setInput] = useState('');
  const past = useRef<string[]>([]);
  const cursor = useRef(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Clicking anywhere on the terminal focuses the prompt, unless the click was a link or a selection.
    const focus = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button')) return;
      if (window.getSelection()?.toString()) return;
      inputRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener('click', focus);
    inputRef.current?.focus({ preventScroll: true });
    return () => window.removeEventListener('click', focus);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = input.trim();
    if (!v) return;
    past.current.push(v);
    cursor.current = past.current.length;
    onExecute(v);
    setInput('');
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp' && past.current.length) {
      e.preventDefault();
      cursor.current = Math.max(0, cursor.current - 1);
      setInput(past.current[cursor.current]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      cursor.current = Math.min(past.current.length, cursor.current + 1);
      setInput(past.current[cursor.current] ?? '');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const hit = COMMAND_NAMES.filter((c) => c.startsWith(input.toLowerCase()));
      if (input && !input.includes(' ') && hit.length === 1) setInput(hit[0] + ' ');
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      onExecute('clear');
    }
  };

  return (
    <form onSubmit={submit} className="tm-prompt" style={{ marginTop: 10 }}>
      <Prompt />
      <div className="tm-input">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          aria-label="Terminal command"
        />
      </div>
    </form>
  );
};

export default TerminalInput;
