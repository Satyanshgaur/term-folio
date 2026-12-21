import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PaperHero from './PaperHero';
import { LLMChatModal } from '../components/LLMChatModal';
import { SnakeGameModal } from '../components/SnakeGameModal';
import { mainProjects, timeline, achievements, links, now } from '../prerender/facts';
import { repos } from '../prerender/repos';
import { blogs } from '../data/blogs';
import './landing.css';

interface LandingProps {
  onOpenTerminal: () => void;
}

const FACES: [string, string][] = [['01', 'About'], ['03', 'Now'], ['04', 'Work'], ['07', 'Contact']];
const TAGS = ['LLM inference', 'C++ / CUDA', 'Systems', 'Kaggle', 'Hackathons'];

// Images are from the projects' own repos; `alt` says what the picture shows.
interface Art {
  src: string;
  alt: string;
  extra?: { src: string; alt: string };
}
const ART: Record<string, Art> = {
  makaar: {
    src: '/img/makaar.webp',
    alt: 'makaar review screen: a handwritten page next to the text it recognised',
    extra: { src: '/img/makaar-accuracy.webp', alt: 'Bar chart of makaar error rates against Gemini' },
  },
  PIPEPYE: { src: '/img/pipepye.webp', alt: 'Chart: SpMV speedup over a single CPU thread as problem size grows' },
  RainCast: { src: '/img/raincast.webp', alt: 'Diagram: satellite to ground station links, with rain fade in São Paulo' },
  'PEFT-Benchmarking': { src: '/img/peft.webp', alt: 'PEFT benchmark summary dashboard: accuracy and GPU memory by method' },
};

const FLOATS = [
  { src: '/img/makaar.webp', cap: 'makaar', cls: 'f1' },
  { src: '/img/raincast.webp', cap: 'RainCast', cls: 'f2' },
  { src: '/img/pipepye.webp', cap: 'PIPEPYE', cls: 'f3' },
  { src: '/img/peft.webp', cap: 'PEFT-Benchmarking', cls: 'f4' },
];

const clock = () =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date());

const Marquee: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div className={`lp-marquee${dark ? ' dark' : ''}`} aria-hidden="true">
    <div className="lp-marquee-track">
      {[0, 1].map((k) => (
        <span key={k}>
          {TAGS.map((t, i) => (
            <i key={t} className={i % 2 ? 'serif' : undefined}>{t}</i>
          ))}
        </span>
      ))}
    </div>
  </div>
);

const BADGE = 'INFERENCE ✦ SYSTEMS ✦ C++ ✦ CUDA ✦ ';

const Landing: React.FC<LandingProps> = ({ onOpenTerminal }) => {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const bar = useRef<HTMLElement>(null);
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
      // The blended bar turns blue over the yellow band, so it goes plain ink there.
      const n = el.querySelector('#now')?.getBoundingClientRect();
      bar.current?.classList.toggle('solid', !!n && n.top < 48 && n.bottom > 48);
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

  // The "view" pill follows the pointer over a project card.
  const track = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div className="lp" ref={root}>
      <header className="lp-bar" ref={bar}>
        <a href="#top" className="lp-brand" onClick={(e) => go(e, 'top')}>
          <b>Satyansh Gaur</b>
          <span>Inference &amp; systems engineer</span>
        </a>
        <p className="lp-local" aria-hidden="true">
          New Delhi, IN <time>{time}</time>
        </p>
        <nav>
          <a href="#record" onClick={(e) => go(e, 'record')}>Record</a>
          <a href="#now" onClick={(e) => go(e, 'now')}>Now</a>
          <a href="#work" onClick={(e) => go(e, 'work')}>Work</a>
          <a href="#writing" onClick={(e) => go(e, 'writing')}>Writing</a>
          <a href="#timeline" onClick={(e) => go(e, 'timeline')}>Timeline</a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Résumé</a>
          <button type="button" className="lp-pill" onClick={onOpenTerminal}>Terminal</button>
        </nav>
      </header>

      <section id="top" className="lp-stage" ref={stage}>
        <div className="lp-sticky">
          <h1 className="lp-sr">Satyansh Gaur — LLM Inference &amp; Systems Engineer (CUDA, C++)</h1>
          <p className="lp-giant" aria-hidden="true">
            <span>Satyansh</span>
            <span>Gaur</span>
          </p>
          {FLOATS.map((f) => (
            <figure key={f.cls} className={`lp-float ${f.cls}`} aria-hidden="true">
              <img src={f.src} alt="" loading="eager" decoding="async" />
              <figcaption>{f.cap}</figcaption>
            </figure>
          ))}
          <svg className="lp-badge" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="lp-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
            </defs>
            <text>
              <textPath href="#lp-circle" textLength="470">{BADGE}</textPath>
            </text>
            <circle cx="100" cy="100" r="5" />
          </svg>
          <PaperHero progress={progress} />
          <p className="lp-cap lp-cap-l" aria-hidden="true">
            ({FACES[face][0]}) <i>{FACES[face][1]}</i>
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
        <section id="record" className="lp-sec lp-record lp-reveal">
          <h2><em>(02)</em> Record</h2>
          <div className="lp-split">
            <ul className="lp-list">
              {achievements.map((a, i) => (
                <li key={a}>
                  <span className="lp-idx">{String(i + 1).padStart(2, '0')}</span>
                  {a}
                </li>
              ))}
            </ul>
            <figure className="lp-side">
              <div className="lp-frame">
                <img src="/img/vayu.webp" alt="Vayu Watch: live Delhi air-quality dashboard with a health advisory" loading="lazy" decoding="async" />
              </div>
              <figcaption>Vayu Watch, the Elastic × Google Cloud Hacknight project</figcaption>
            </figure>
          </div>
        </section>
      </main>

      <section id="now" className="lp-now lp-reveal">
        <div className="lp-main">
          <p className="lp-now-meta">
            <span className="lp-pulse" aria-hidden="true" /> <em>(03)</em> Now · updated {now.updated}
          </p>
          <h2>Now</h2>
          <dl>
            {now.items.map(([label, text]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <main className="lp-main">
        <section id="work" className="lp-sec lp-work lp-reveal">
          <h2><em>(04)</em> Work</h2>
          <ol className="lp-cards">
            {mainProjects.map((p, i) => {
              const art = ART[p.name];
              return (
                <li key={p.name} className={`lp-card${i % 2 ? ' flip' : ''}`}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer" onMouseMove={track} aria-label={`${p.name} on GitHub`}>
                    <div className="lp-media">
                      {art ? (
                        <>
                          <div className="lp-frame">
                            <img src={art.src} alt={art.alt} loading="lazy" decoding="async" />
                          </div>
                          {art.extra && (
                            <div className="lp-frame lp-img2">
                              <img src={art.extra.src} alt={art.extra.alt} loading="lazy" decoding="async" />
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="lp-frame lp-type" aria-hidden="true">
                          <code>speech-to-text</code>
                          <span>↓</span>
                          <code className="hot">vaad</code>
                          <span>↓</span>
                          <code>agent tools</code>
                        </div>
                      )}
                      <span className="lp-view" aria-hidden="true">View ↗</span>
                    </div>
                    <div className="lp-copy">
                      <span className="lp-no">({String(i + 1).padStart(2, '0')})</span>
                      <h3>{p.name}</h3>
                      <p>{p.text}</p>
                    </div>
                  </a>
                </li>
              );
            })}
          </ol>
          <Link to="/projects" className="lp-all">
            <span>All projects <sup>{repos.length}</sup></span>
            <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section id="writing" className="lp-sec lp-writing lp-reveal">
          <h2><em>(05)</em> Writing</h2>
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
            <h2><em>(06)</em> Timeline</h2>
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
        <p className="lp-hello">Say hello</p>
        <a className="lp-mail" href={`mailto:${links.email}`}>{links.email}</a>
        <div className="lp-foot-links">
          <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={links.x} target="_blank" rel="noopener noreferrer">X</a>
          <a href={links.kaggle} target="_blank" rel="noopener noreferrer">Kaggle</a>
          <a href={links.codeberg} target="_blank" rel="noopener noreferrer">Codeberg</a>
          <Link to="/about">About</Link>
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
