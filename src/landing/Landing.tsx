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

const FACES: [string, string][] = [['01', 'About'], ['02', 'Record'], ['03', 'Work'], ['05', 'Timeline']];
const TAGS = ['LLM inference', 'C++ / CUDA', 'Systems', 'Kaggle', 'Hackathons'];

const clock = () =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date());

const Marquee: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div className={`lp-marquee${dark ? ' dark' : ''}`} aria-hidden="true">
    <div className="lp-marquee-track">
      {[0, 1].map((k) => (
        <span key={k}>
          {TAGS.map((t) => (
            <i key={t}>{t}</i>
          ))}
        </span>
      ))}
    </div>
  </div>
);

const Landing: React.FC<LandingProps> = ({ onOpenTerminal }) => {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [face, setFace] = useState(0);
  const [time, setTime] = useState(clock);
  const [chat, setChat] = useState(false);
  const [snake, setSnake] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setTime(clock()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Scroll drives the kiosk: progress through the tall stage picks the face.
  useEffect(() => {
    const el = root.current;
    const st = stage.current;
    if (!el || !st) return;
    const onScroll = () => {
      const r = st.getBoundingClientRect();
      const p = Math.min(Math.max(-r.top / Math.max(r.height - el.clientHeight, 1), 0), 1);
      progress.current = p;
      st.style.setProperty('--p', p.toFixed(4));
      setFace(Math.min(Math.round(p * 3), 3));
    };
    onScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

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
      <header className="lp-bar">
        <a href="#top" className="lp-brand" onClick={(e) => go(e, 'top')}>
          <b>Satyansh Gaur</b>
          <span>Inference &amp; systems engineer</span>
        </a>
        <p className="lp-local" aria-hidden="true">
          New Delhi, IN <time>{time}</time>
        </p>
        <nav>
          <a href="#record" onClick={(e) => go(e, 'record')}>Record</a>
          <a href="#work" onClick={(e) => go(e, 'work')}>Work</a>
          <a href="#writing" onClick={(e) => go(e, 'writing')}>Writing</a>
          <a href="#timeline" onClick={(e) => go(e, 'timeline')}>Timeline</a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Résumé</a>
          <button type="button" className="lp-pill" onClick={onOpenTerminal}>Terminal</button>
        </nav>
      </header>

      <section id="top" className="lp-stage" ref={stage}>
        <div className="lp-sticky">
          <h1 className="lp-sr">Satyansh Gaur — Inference &amp; Systems Engineer</h1>
          <p className="lp-giant" aria-hidden="true">
            <span>Satyansh</span>
            <span>Gaur</span>
          </p>
          <PaperHero progress={progress} />
          <p className="lp-cap lp-cap-l" aria-hidden="true">
            ({FACES[face][0]}) {FACES[face][1]}
          </p>
          <p className="lp-cap lp-cap-r" aria-hidden="true">
            <span className="lp-arrows">
              {Array.from({ length: 9 }).map((_, i) => (
                <i key={i} style={{ animationDelay: `${(i % 3) * 0.18 + Math.floor(i / 3) * 0.18}s` }} />
              ))}
            </span>
            Please scroll down
          </p>
        </div>
      </section>

      <Marquee />

      <main className="lp-main">
        <section id="record" className="lp-sec lp-reveal">
          <h2><em>(02)</em> Record</h2>
          <ul className="lp-list">
            {achievements.map((a, i) => (
              <li key={a}>
                <span className="lp-idx">{String(i + 1).padStart(2, '0')}</span>
                {a}
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="lp-sec lp-reveal">
          <h2><em>(03)</em> Work</h2>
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
          <h2><em>(04)</em> Writing</h2>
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
      </main>

      <section id="timeline" className="lp-dark">
        <div className="lp-led" aria-hidden="true" />
        <div className="lp-main">
          <div className="lp-sec lp-reveal">
            <h2><em>(05)</em> Timeline</h2>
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
          </div>
        </div>
        <Marquee dark />
      </section>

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
