import React, { useEffect, useRef } from 'react';
import { useTerminal } from '../../hooks/useTerminal';
import TerminalHistory from './TerminalHistory';
import TerminalInput from './TerminalInput';
import './terminal.css';

interface TerminalProps {
  onExit?: () => void;
}

const Terminal: React.FC<TerminalProps> = ({ onExit }) => {
  const { history, executeCommand } = useTerminal(onExit);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Follow new output, but leave the banner in view on first load.
  useEffect(() => {
    if (history.length > 1 && scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [history]);

  return (
    <div className="tm h-full w-full">
      {onExit && (
        <button type="button" className="tm-back" onClick={onExit}>
          <span aria-hidden="true">←</span> Main screen
        </button>
      )}
      <div ref={scrollRef} className="h-full overflow-y-auto terminal-scroll px-4 sm:px-8 py-6 pb-24">
        <div className="mx-auto max-w-[120ch]">
          <TerminalHistory history={history} onRun={executeCommand} />
          <TerminalInput onExecute={executeCommand} />
        </div>
      </div>
    </div>
  );
};

export default Terminal;
