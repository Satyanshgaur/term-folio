import React from 'react';
import { Link } from 'react-router-dom';
import { IDENTITY, about, faq, links, education, achievements, toolsUsed } from '../prerender/facts';
import '../landing/landing.css';

// Entity page: the same definition, facts and Q&A that the prerendered HTML and llms.txt carry.
const About: React.FC = () => (
  <div className="lp lp-sub">
    <header className="lp-bar">
      <Link to="/" className="lp-brand">
        <b>{IDENTITY.name}</b>
        <span>← Back to home</span>
      </Link>
      <p className="lp-local" aria-hidden="true">About</p>
      <nav>
        <Link to="/projects">Projects</Link>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Résumé</a>
      </nav>
    </header>

    <main className="lp-main">
      <article className="lp-sec lp-all-head">
        <h1>
          About <i>Satyansh</i>
        </h1>
        <p className="lp-lede">{IDENTITY.definition}</p>
        <p className="lp-lede">{IDENTITY.notToBeConfused}</p>

        <dl className="lp-facts-list">
          <div><dt>location</dt><dd>{IDENTITY.location}</dd></div>
          <div><dt>education</dt><dd>{education.degree}, {education.school}, {education.cgpa} CGPA, graduating {education.graduating}</dd></div>
          <div><dt>focus</dt><dd>{IDENTITY.knowsAbout.slice(0, 6).join(', ')}</dd></div>
          <div><dt>tools</dt><dd>{toolsUsed.join(', ')}</dd></div>
          {about.map(([k, v]) => (
            <div key={k}><dt>{k.toLowerCase()}</dt><dd>{v}</dd></div>
          ))}
          <div><dt>contact</dt><dd><a href={`mailto:${links.email}`}>{links.email}</a></dd></div>
          <div><dt>profiles</dt><dd>
            <a href={links.github} rel="me">GitHub</a>, <a href={links.linkedin} rel="me">LinkedIn</a>, <a href={links.kaggle} rel="me">Kaggle</a>, <a href={links.x} rel="me">X</a>, <a href={links.codeberg} rel="me">Codeberg</a>
          </dd></div>
        </dl>

        <h2 className="lp-q-h">Questions</h2>
        <dl className="lp-faq">
          {faq.map(([q, a]) => (
            <div key={q}><dt>{q}</dt><dd>{a}</dd></div>
          ))}
        </dl>

        <h2 className="lp-q-h">Record</h2>
        <ul className="lp-list">
          {achievements.map((a, i) => (
            <li key={a}><span className="lp-idx">{String(i + 1).padStart(2, '0')}</span>{a}</li>
          ))}
        </ul>
      </article>
    </main>
    <footer className="lp-foot">
      <Link className="lp-mail" to="/">Back to home</Link>
    </footer>
  </div>
);

export default About;
