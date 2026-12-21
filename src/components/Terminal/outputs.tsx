import React from 'react';
import { BANNER } from '../../terminal/banner';
import { about, achievements, links, mainProjects, now, timeline, toolsUsed } from '../../prerender/facts';
import { repos } from '../../prerender/repos';
import { blogs } from '../../data/blogs';

import { COMMANDS, type Run } from './commands';

const Cmd: React.FC<{ run: Run; name: string }> = ({ run, name }) => (
  <button type="button" className="tm-cmd" onClick={() => run(name.split(' ')[0])}>
    {name}
  </button>
);

const A: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="tm-block">
    <p className="tm-head"># {title}</p>
    {children}
  </div>
);

export const Help: React.FC<{ run: Run }> = ({ run }) => (
  <Section title="commands">
    {COMMANDS.map(([name, text]) => (
      <div className="tm-row" key={name}>
        <Cmd run={run} name={name} />
        <span className="tm-dim">{text}</span>
      </div>
    ))}
  </Section>
);

const Links: React.FC = () => (
  <div className="tm-block">
    <div className="tm-row"><span>email</span><a href={`mailto:${links.email}`}>{links.email}</a></div>
    <div className="tm-row"><span>resume</span><A href="/resume.pdf">{links.resume}</A></div>
  </div>
);

export const Welcome: React.FC<{ run: Run }> = ({ run }) => (
  <div>
    <div className="tm-banner" aria-label="Satyansh Gaur" role="img">
      <pre className="a" aria-hidden="true">{BANNER.slice(0, 7).join('\n')}</pre>
      <pre className="b" aria-hidden="true">{BANNER.slice(8).join('\n')}</pre>
    </div>
    <p className="tm-block">
      Inference &amp; systems engineer · New Delhi, IN
      <br />
      <span className="tm-dim">Type a command and press enter. Tab completes, ↑ recalls.</span>
    </p>
    <Help run={run} />
    <Links />
  </div>
);

export const About: React.FC = () => (
  <Section title="about">
    {about.map(([label, text]) => (
      <div className="tm-row" key={label}>
        <span>{label.toLowerCase()}</span>
        <span>{text}</span>
      </div>
    ))}
  </Section>
);

export const Now: React.FC = () => (
  <Section title={`now (updated ${now.updated})`}>
    {now.items.map(([label, text]) => (
      <div className="tm-row" key={label}>
        <span>{label.toLowerCase()}</span>
        <span>{text}</span>
      </div>
    ))}
  </Section>
);

export const Work: React.FC = () => (
  <Section title="work">
    {mainProjects.map((p) => (
      <p key={p.name} style={{ margin: '0 0 10px' }}>
        <A href={p.href}>{p.name}</A>
        <br />
        <span className="tm-dim">{p.text}</span>
      </p>
    ))}
  </Section>
);

export const Projects: React.FC = () => (
  <Section title={`projects (${repos.length} public repositories)`}>
    {repos.map((r) => (
      <div className="tm-row wide" key={r.name}>
        <A href={r.url}>{r.name}</A>
        <span>
          {r.description}
          {r.language && <span className="tm-dim"> [{r.language}]</span>}
        </span>
      </div>
    ))}
    <p className="tm-dim" style={{ marginTop: 8 }}>Descriptions are from GitHub.</p>
  </Section>
);

export const Record: React.FC = () => (
  <Section title="record">
    <ul className="tm-ul">
      {achievements.map((a) => (
        <li key={a}>{a}</li>
      ))}
    </ul>
  </Section>
);

export const Timeline: React.FC = () => (
  <Section title="timeline">
    {timeline.map((t) => (
      <div className="tm-row" key={t.when + t.title}>
        <span>{t.when}</span>
        <span>
          {t.href ? <A href={t.href}>{t.title}</A> : t.title}
          {t.text && <span className="tm-dim"> {t.text}</span>}
        </span>
      </div>
    ))}
  </Section>
);

export const Writing: React.FC<{ run: Run }> = ({ run }) => (
  <Section title="writing">
    {blogs.map((b) => (
      <div className="tm-row" key={b.id}>
        <button type="button" className="tm-cmd" onClick={() => run(`read ${b.id}`)}>{b.id}</button>
        <span>
          {b.title} <span className="tm-dim">{b.date}</span>
        </span>
      </div>
    ))}
    <p className="tm-dim" style={{ marginTop: 8 }}>read &lt;id&gt; to open one.</p>
  </Section>
);

export const Skills: React.FC = () => (
  <Section title="skills">
    <p style={{ margin: 0 }}>{toolsUsed.join(', ')}</p>
    <p className="tm-dim" style={{ margin: '6px 0 0' }}>Only tools a public repo shows.</p>
  </Section>
);

export const Contact: React.FC = () => (
  <Section title="contact">
    <div className="tm-row"><span>email</span><a href={`mailto:${links.email}`}>{links.email}</a></div>
    <div className="tm-row"><span>github</span><A href={links.github}>{links.github}</A></div>
    <div className="tm-row"><span>linkedin</span><A href={links.linkedin}>{links.linkedin}</A></div>
    <div className="tm-row"><span>x</span><A href={links.x}>{links.x}</A></div>
    <div className="tm-row"><span>kaggle</span><A href={links.kaggle}>{links.kaggle}</A></div>
    <div className="tm-row"><span>codeberg</span><A href={links.codeberg}>{links.codeberg}</A></div>
    <div className="tm-row"><span>resume</span><A href="/resume.pdf">{links.resume}</A></div>
  </Section>
);

export const Resume: React.FC = () => (
  <p className="tm-block">
    <span className="tm-ok">opened</span> <A href="/resume.pdf">{links.resume}</A>
    <br />
    <span className="tm-dim">If nothing opened, your browser blocked the pop-up; use the link.</span>
  </p>
);

// "**bold**" inside a line becomes <strong>.
const inline = (t: string) =>
  t.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

type Block = { kind: 'h' | 'code' | 'p'; text: string };

// Blog content is plain text: ``` fences, "##" headings, everything else grouped into paragraphs at blank lines.
function blocks(content: string): Block[] {
  const out: Block[] = [];
  let para: string[] = [];
  let code: string[] | null = null;
  const flush = () => {
    if (para.length) out.push({ kind: 'p', text: para.join('\n') });
    para = [];
  };
  for (const line of content.split('\n')) {
    if (line.trim().startsWith('```')) {
      if (code) { out.push({ kind: 'code', text: code.join('\n') }); code = null; } else { flush(); code = []; }
    } else if (code) code.push(line);
    else if (line.startsWith('##')) { flush(); out.push({ kind: 'h', text: line.replace(/^#+\s*/, '') }); }
    else if (!line.trim()) flush();
    else para.push(line.trim());
  }
  flush();
  return out;
}

export const Article: React.FC<{ id: string }> = ({ id }) => {
  const b = blogs.find((x) => x.id === id);
  if (!b) return null;
  return (
    <div className="tm-block">
      <p className="tm-head"># {b.title}</p>
      <p className="tm-dim" style={{ margin: '0 0 12px' }}>{b.date} · {b.topic}</p>
      {blocks(b.content).map((x, i) =>
        x.kind === 'code' ? (
          <pre key={i} className="tm-pre tm-ok" style={{ margin: '0 0 12px' }}>{x.text}</pre>
        ) : x.kind === 'h' ? (
          <p key={i} className="tm-key" style={{ margin: '14px 0 6px', fontWeight: 700 }}>## {inline(x.text)}</p>
        ) : (
          <p key={i} className="tm-pre" style={{ margin: '0 0 12px' }}>{inline(x.text)}</p>
        ),
      )}
      <p className="tm-dim">
        Also at <A href={`/minddump/${b.id}`}>/minddump/{b.id}</A>
      </p>
    </div>
  );
};
