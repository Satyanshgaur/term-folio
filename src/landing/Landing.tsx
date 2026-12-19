import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PaperHero from './PaperHero';
import { LLMChatModal } from '../components/LLMChatModal';
import { SnakeGameModal } from '../components/SnakeGameModal';
import { mainProjects, timeline, achievements, links } from '../prerender/facts';
import { blogs } from '../data/blogs';
import './landing.css';

interface LandingProps {
  onOpenTerminal: () => void;
}

const Landing: React.FC<LandingProps> = ({ onOpenTerminal }) => {
  const root = useRef<HTMLDivElement>(null);
  const [chat, setChat] = useState(false);
  const [snake, setSnake] = useState(false);

  // Fade sections in once as they scroll into view.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = el.querySelectorAll('.lp-reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((i) => i.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { root: el, threshold: 0.12 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  const go = (e: React.MouseEvent<HTMLElement>, id: string) => {
    e.preventDefault();
    e.currentTarget.closest('.lp')?.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="lp" ref={root}>
      <header className="lp-nav">
        <a href="#top" className="lp-brand" onClick={(e) => go(e, 'top')}>Satyansh Gaur</a>
        <nav>
          <a href="#record" onClick={(e) => go(e, 'record')}>Record</a>
          <a href="#work" onClick={(e) => go(e, 'work')}>Work</a>
          <a href="#writing" onClick={(e) => go(e, 'writing')}>Writing</a>
          <a href="#timeline" onClick={(e) => go(e, 'timeline')}>Timeline</a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Résumé</a>
          <button type="button" className="lp-pill" onClick={onOpenTerminal}>Terminal</button>
        </nav>
      </header>

      <section id="top" className="lp-hero">
        <h1 className="lp-sr">Satyansh Gaur — Inference &amp; Systems Engineer</h1>
        <PaperHero />
        <p className="lp-hint">Move your cursor</p>
      </section>

      <main className="lp-main">
        <section id="record" className="lp-sec lp-reveal">
          <h2>Record</h2>
          <ul className="lp-list">
            {achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>

        <section id="work" className="lp-sec lp-reveal">
          <h2>Work</h2>
          <ul className="lp-rows">
            {mainProjects.map((p) => (
              <li key={p.name}>
                <a href={p.href} target="_blank" rel="noopener noreferrer">
                  <span className="lp-row-title">{p.name}</span>
                  <span className="lp-row-text">{p.text}</span>
                  <span className="lp-arrow">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="writing" className="lp-sec lp-reveal">
          <h2>Writing</h2>
          <ul className="lp-rows">
            {blogs.map((b) => (
              <li key={b.id}>
                <Link to={`/minddump/${b.id}`}>
                  <span className="lp-row-title">{b.title}</span>
                  <span className="lp-row-text lp-mono">{b.date}</span>
                  <span className="lp-arrow">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section id="timeline" className="lp-sec lp-reveal">
          <h2>Timeline</h2>
          <ol className="lp-time">
            {timeline.map((t) => (
              <li key={t.when + t.title}>
                <span className="lp-when">{t.when}</span>
                <div>
                  <p className="lp-row-title">
                    {t.href ? <a href={t.href} target="_blank" rel="noopener noreferrer">{t.title} ↗</a> : t.title}
                  </p>
                  {t.text && <p className="lp-row-text">{t.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

      </main>

      <footer className="lp-foot lp-reveal">
        <a className="lp-mail" href={`mailto:${links.email}`}>{links.email}</a>
        <div className="lp-foot-links">
          <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={links.x} target="_blank" rel="noopener noreferrer">X</a>
          <a href={links.kaggle} target="_blank" rel="noopener noreferrer">Kaggle</a>
          <a href={links.codeberg} target="_blank" rel="noopener noreferrer">Codeberg</a>
          <button type="button" onClick={() => setChat(true)}>Ask the AI</button>
          <button type="button" onClick={() => setSnake(true)}>Snake</button>
        </div>
      </footer>

      {chat && <LLMChatModal onClose={() => setChat(false)} />}
      {snake && <SnakeGameModal onClose={() => setSnake(false)} />}
    </div>
  );
};

export default Landing;
