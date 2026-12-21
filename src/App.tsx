import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import BlogPost from './pages/BlogPost';
import Minddump from './pages/Minddump';
import AllProjects from './pages/AllProjects';
import About from './pages/About';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import Navigation from './components/layout/Navigation';
import CustomCursor from './components/layout/CustomCursor';
import ThreeConstellationBackground from './components/layout/ThreeConstellationBackground';

function AppContent() {
  const location = useLocation();
  useDocumentMeta();
    const [isTerminalMode, setIsTerminalMode] = useState(false);
  // The GUI home page brings its own header and scene.
  const isGuiHome = (location.pathname === '/' && !isTerminalMode) || location.pathname === '/projects' || location.pathname === '/about';

  return (
    <div className="min-h-screen bg-bg-deep text-text-main selection:bg-syntax-blue/30 font-mono relative overflow-x-hidden overflow-y-auto terminal-scroll">
      {/* 3D Interactive Three.js Constellation Background */}
      {!isGuiHome && <ThreeConstellationBackground />}

      {/* Dynamic Background Glow, clipped so it can't add a second scroll area */}
      {!isGuiHome && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-syntax-blue/5 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-syntax-purple/5 blur-[100px] rounded-full"></div>
        </div>
      )}

      {!isGuiHome && <CustomCursor />}
      
      {!isGuiHome && <div className="fixed top-0 w-full z-[100]">
        <Navigation 
          isTerminalMode={isTerminalMode} 
          onToggleView={() => setIsTerminalMode(!isTerminalMode)} 
        />
      </div>}

      <main className="relative z-10 h-screen w-full">
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                isTerminalMode={isTerminalMode}
                onToggleTerminal={(val) => setIsTerminalMode(val)}
              />
            } 
          />
          <Route path="/projects" element={<AllProjects />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/blog" element={<Navigate to="/minddump" replace />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/minddump" element={<Minddump />} />
          <Route path="/minddump/:id" element={<BlogPost />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
