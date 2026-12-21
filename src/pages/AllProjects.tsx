import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { repos, repoSync } from '../prerender/repos';
import { links } from '../prerender/facts';
import '../landing/landing.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const when = (d: string) => `${MONTHS[Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)}`;

const AllProjects: React.FC = () => {
  const [lang, setLang] = useState('All');
  const langs = useMemo(() => ['All', ...Array.from(new Set(repos.map((r) => r.language).filter((l): l is string => !!l)))], []);
  const shown = lang === 'All' ? repos : repos.filter((r) => r.language === lang);

  return (
    <div className="lp lp-sub">
      <header className="lp-bar">
        <Link to="/" className="lp-brand">
          <b>Satyansh Gaur</b>
          <span>← Back to home</span>
        </Link>
        <p className="lp-local" aria-hidden="true">Public repositories</p>
        <nav>
          <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Résumé</a>
        </nav>
      </header>

      <main className="lp-main">
        <section className="lp-sec lp-all-head">
          <h1>
            All <i>projects</i>
          </h1>
          <p className="lp-lede">
            {repos.length} public repositories. The one-line descriptions come straight from GitHub; synced {repoSync}.
          </p>
          <div className="lp-chips" role="group" aria-label="Filter by language">
            {langs.map((l) => (
              <button key={l} type="button" className={l === lang ? 'on' : undefined} onClick={() => setLang(l)}>
                {l}
              </button>
            ))}
          </div>
        </section>

        <ul className="lp-grid">
          {shown.map((r) => (
            <li key={r.name} className="lp-repo">
              <h2>
                <a href={r.url} target="_blank" rel="noopener noreferrer">{r.name}</a>
              </h2>
              <p>{r.description}</p>
              <div className="lp-meta">
                {r.language && <span>{r.language}</span>}
                {r.stars > 0 && <span>★ {r.stars}</span>}
                <span>{when(r.pushed)}</span>
                {r.homepage && (
                  <a href={r.homepage} target="_blank" rel="noopener noreferrer" className="lp-live">
                    Live ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </main>
      <footer className="lp-foot">
        <Link className="lp-mail" to="/">Back to home</Link>
      </footer>
    </div>
  );
};

export default AllProjects;
