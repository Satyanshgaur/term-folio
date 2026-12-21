import React from 'react';
import Terminal from '../components/Terminal/Terminal';
import Landing from '../landing/Landing';

interface HomeProps {
  isTerminalMode: boolean;
  onToggleTerminal: (val: boolean) => void;
}

const Home: React.FC<HomeProps> = ({ isTerminalMode, onToggleTerminal }) => (
  <div className="w-full h-full">
    {isTerminalMode ? (
      <div className="h-full w-full animate-fade-in pt-16">
        <Terminal onExit={() => onToggleTerminal(false)} />
      </div>
    ) : (
      <Landing onOpenTerminal={() => onToggleTerminal(true)} />
    )}
  </div>
);
export default Home;
