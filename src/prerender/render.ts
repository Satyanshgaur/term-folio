import { blogs } from '../data/blogs';
import { projects } from '../data/projects';
import { SITE, mainProjects, timeline, achievements, links, education, now } from './facts';
import { repos } from './repos';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  type: 'website' | 'article';
  body: string;
  published?: string;
  jsonLd?: object;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const MONTHS: Record<string, string> = { JAN: '01', FEB: '02', MAR: '03', APR: '04', MAY: '05', JUN: '06', JUL: '07', AUG: '08', SEP: '09', OCT: '10', NOV: '11', DEC: '12' };
// "FEB 2026" -> "2026-02": the posts carry a month, not a day.
const isoMonth = (d: string) => {
  const [m, y] = d.split(' ');
  return `${y}-${MONTHS[m] ?? '01'}`;
};

const nav = `<nav><a href="/">Home</a> · <a href="/minddump">Minddump</a> · <a href="${links.resume}">Resume</a> · <a href="${links.github}">GitHub</a></nav>`;

function articleBody(content: string): string {
  return content
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean)
    .map((t) => {
      if (t.startsWith('##')) return `<h2>${esc(t.replace(/^##+\s*/, ''))}</h2>`;
      if (t.startsWith('```')) return `<pre><code>${esc(t.split('\n').slice(1, -1).join('\n'))}</code></pre>`;
      if (/^[-*] /.test(t)) {
        return `<ul>${t.split('\n').map((i) => `<li>${esc(i.replace(/^[-*]\s+/, ''))}</li>`).join('')}</ul>`;
      }
      return `<p>${esc(t)}</p>`;
    })
    .join('\n');
}

function home(): PageMeta {
  const time = timeline
    .map(
      (t) =>
        `<li><strong>${esc(t.when)}</strong> — ${t.href ? `<a href="${t.href}">${esc(t.title)}</a>` : esc(t.title)}${
          t.text ? `. ${esc(t.text)}` : ''
        }</li>`,
    )
    .join('');
  const projs = mainProjects
    .map((p) => `<li><a href="${p.href}"><strong>${esc(p.name)}</strong></a> — ${esc(p.text)}</li>`)
    .join('');
  const more = projects
    .map((p) => `<li><a href="/projects/${p.id}">${esc(p.title)}</a> — ${esc(p.subtitle)}</li>`)
    .join('');
  const writing = blogs
    .map((b) => `<li><a href="/minddump/${b.id}">${esc(b.title)}</a> (${esc(b.date)})</li>`)
    .join('');
  const body = `<main>
<h1>Satyansh Gaur</h1>
<p>Computer science undergraduate (${education.school}, ${education.cgpa} CGPA, class of ${education.graduating}) in New Delhi, working toward inference and systems engineering: LLM inference, GPUs, C++/CUDA, small models on consumer hardware.</p>
${nav}
<h2>Record</h2><ul>${achievements.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
<h2>Now (updated ${now.updated})</h2><ul>${now.items.map(([l, t]) => `<li><strong>${esc(l)}:</strong> ${esc(t)}</li>`).join('')}</ul>
<h2>Main projects</h2><ul>${projs}</ul>
<p><a href="/projects">All projects (${repos.length} public repositories)</a></p>
<h2>Timeline</h2><ul>${time}</ul>
<h2>More project write-ups</h2><ul>${more}</ul>
<h2>Writing</h2><ul>${writing}</ul>
<h2>Elsewhere</h2>
<ul><li><a href="${links.github}">GitHub</a></li><li><a href="${links.codeberg}">Codeberg</a></li><li><a href="${links.linkedin}">LinkedIn</a></li><li><a href="${links.x}">X (@ogodzee)</a></li><li><a href="${links.kaggle}">Kaggle</a></li><li><a href="${links.resume}">Resume (PDF)</a></li><li><a href="mailto:${links.email}">${links.email}</a></li></ul>
<p>This is the plain version of the page. The interactive terminal loads with JavaScript.</p>
</main>`;
  return {
    path: '/',
    title: 'Satyansh Gaur — Inference & Systems Engineer',
    description:
      'Satyansh Gaur: CS undergrad in New Delhi working on LLM inference and systems software. Hackathon winner, Kaggle medalist, former AI/ML intern at Cimplifie.',
    type: 'website',
    body,
    jsonLd: personJsonLd(),
  };
}

function project(id: string): PageMeta {
  const p = projects.find((x) => x.id === id)!;
  const body = `<main>${nav}<article>
<h1>${esc(p.title)}</h1><p>${esc(p.subtitle)}</p><p>${esc(p.description)}</p>
<h2>Metrics</h2><ul>${p.metrics.map((m) => `<li>${esc(m.label)}: ${esc(m.value)} (${esc(m.description)})</li>`).join('')}</ul>
<h2>Stack</h2><p>${p.stack.map(esc).join(', ')}</p>
<h2>Features</h2><ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
<h2>Challenges</h2><ul>${p.challenges.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
${p.githubUrl ? `<p><a href="${p.githubUrl}">Source on GitHub</a></p>` : ''}
</article></main>`;
  const path = `/projects/${id}`;
  return {
    path,
    title: `${p.title} — Satyansh Gaur`,
    description: p.description,
    type: 'website',
    body,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: p.title,
      description: p.description,
      url: SITE + path,
      author: { '@type': 'Person', name: 'Satyansh Gaur', url: SITE },
      ...(p.githubUrl ? { codeRepository: p.githubUrl } : {}),
    },
  };
}

function post(id: string, base: '/blog' | '/minddump'): PageMeta {
  const b = blogs.find((x) => x.id === id)!;
  const body = `<main>${nav}<article><h1>${esc(b.title)}</h1><p>${esc(b.date)} · ${esc(b.topic)}</p>${articleBody(b.content)}</article></main>`;
  const path = `${base}/${id}`;
  const published = isoMonth(b.date);
  return {
    path,
    title: `${b.title} — Satyansh Gaur`,
    description: b.summary,
    type: 'article',
    body,
    published,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: b.title,
      description: b.summary,
      datePublished: published,
      author: { '@type': 'Person', name: 'Satyansh Gaur', url: SITE },
      mainEntityOfPage: SITE + canonicalPath(path),
      image: `${SITE}/og.png`,
      ...(b.tags ? { keywords: b.tags.join(', ') } : {}),
    },
  };
}

function allProjects(): PageMeta {
  const list = repos
    .map(
      (r) =>
        `<li><a href="${r.url}"><strong>${esc(r.name)}</strong></a> — ${esc(r.description)}${r.language ? ` (${esc(r.language)})` : ''}${
          r.homepage ? ` <a href="${r.homepage}">live</a>` : ''
        }</li>`,
    )
    .join('');
  return {
    path: '/projects',
    title: 'All projects — Satyansh Gaur',
    description: `${repos.length} public repositories by Satyansh Gaur: LLM inference, GPU solvers, offline OCR, agents and ML experiments. Descriptions are from GitHub.`,
    type: 'website',
    body: `<main>${nav}<h1>All projects</h1><p>${repos.length} public repositories, with the one-line description from GitHub.</p><ul>${list}</ul></main>`,
  };
}

function minddump(): PageMeta {
  const list = blogs
    .map((b) => `<li><a href="/minddump/${b.id}">${esc(b.title)}</a> — ${esc(b.date)}. ${esc(b.summary)}</li>`)
    .join('');
  return {
    path: '/minddump',
    title: 'Minddump — Satyansh Gaur',
    description: 'Engineering notes by Satyansh Gaur: GPU memory, parameter-efficient fine-tuning, multi-agent systems and Linux setups.',
    type: 'website',
    body: `<main>${nav}<h1>Minddump</h1><ul>${list}</ul></main>`,
  };
}

export const canonicalPath = (path: string) => (path.startsWith('/blog/') ? path.replace('/blog/', '/minddump/') : path);

export function allPages(): PageMeta[] {
  return [
    home(),
    allProjects(),
    minddump(),
    ...projects.map((p) => project(p.id)),
    ...blogs.map((b) => post(b.id, '/minddump')),
    ...blogs.map((b) => post(b.id, '/blog')),
  ];
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Satyansh Gaur',
    url: SITE,
    image: `${SITE}/photos/satyansh.jpeg`,
    email: `mailto:${links.email}`,
    jobTitle: 'Inference & Systems Engineer (student)',
    description: 'Computer science undergraduate working on LLM inference, GPU and systems software.',
    homeLocation: { '@type': 'Place', name: 'New Delhi, India' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
    sameAs: [links.github, links.codeberg, links.linkedin, links.x, links.kaggle],
  };
}
