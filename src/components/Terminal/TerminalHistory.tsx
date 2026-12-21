import React from 'react';
import type { TerminalLine } from '../../hooks/useTerminal';
import type { Run } from './commands';

export const Prompt: React.FC = () => (
  <span className="tm-prompt" aria-hidden="true">
    <span className="user">satyansh</span>
    <span className="host">@portfolio</span>
    <span className="sym">:~$</span>
  </span>
);

interface TerminalHistoryProps {
  history: TerminalLine[];
  onRun: Run;
}

const TerminalHistory: React.FC<TerminalHistoryProps> = ({ history, onRun }) => (
  <div>
    {history.map((line, i) =>
      line.type === 'input' ? (
        <div key={i} className="tm-prompt" style={{ marginTop: 10 }}>
          <Prompt />
          <span>{line.content as string}</span>
        </div>
      ) : (
        <div key={i} className={line.type === 'error' ? 'tm-err' : line.type === 'info' ? 'tm-dim' : undefined}>
          {typeof line.content === 'function' ? line.content(onRun) : line.content}
        </div>
      ),
    )}
  </div>
);

export default TerminalHistory;
