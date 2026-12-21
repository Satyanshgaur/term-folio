// Runs after `vite build`: writes real HTML (head + content) for every route into dist/, plus the files
// that search engines and AI agents read: sitemap.xml, profile.json, resume.json, llms.txt, llms-full.txt, about.md.
// The React app still takes over on load. Everything is generated from src/prerender/facts.ts so surfaces cannot drift.
import { createServer } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://satyansh.indevs.in';
const INDEXNOW_KEY = '5f3c9a1e7b2d4c80a6e1f9b34d7c2a58';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { allPages, personJsonLd, canonicalPath: canon } = await server.ssrLoadModule('/src/prerender/render.ts');
const facts = await server.ssrLoadModule('/src/prerender/facts.ts');
const { repos } = await server.ssrLoadModule('/src/prerender/repos.ts');
const { blogs } = await server.ssrLoadModule('/src/data/blogs/index.ts');
const L = facts.links;
const ID = facts.IDENTITY;

// lastmod = the date of the last commit, not "today": engines ignore lastmod that always moves.
let modified = new Date().toISOString().slice(0, 10);
try {
  modified = execSync('git log -1 --format=%cs', { cwd: new URL('..', import.meta.url).pathname }).toString().trim() || modified;
} catch { /* no git history in this build environment: keep today */ }

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const template = await readFile(join(dist, 'index.html'), 'utf8');
const ogImage = `${SITE}/og.png`;
const me = [L.github, L.linkedin, L.kaggle, L.x, L.codeberg];

function render(page) {
  const canonicalPath = canon(page.path);
  const url = SITE + (canonicalPath === '/' ? '/' : canonicalPath);
  const identity = page.path === '/' || page.path === '/about';
  const head = `
    <meta name="description" content="${esc(page.description)}" />
    <meta name="author" content="Satyansh Gaur" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" type="text/plain" href="${SITE}/llms.txt" title="llms.txt" />
    <link rel="alternate" type="application/json" href="${SITE}/profile.json" title="Profile (JSON)" />${
      identity ? `\n    <link rel="alternate" type="text/markdown" href="${SITE}/about.md" title="About (Markdown)" />${me.map((h) => `\n    <link rel="me" href="${h}" />`).join('')}` : ''
    }
    <meta property="og:site_name" content="Satyansh Gaur" />
    <meta property="og:type" content="${page.type}" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Satyansh Gaur, LLM inference and systems engineer" />
    <meta property="og:locale" content="en_IN" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(page.title)}" />
    <meta name="twitter:description" content="${esc(page.description)}" />
    <meta name="twitter:image" content="${ogImage}" />
    <meta name="twitter:site" content="@ogodzee" />
    <meta name="twitter:creator" content="@ogodzee" />${
      page.published ? `\n    <meta property="article:published_time" content="${page.published}" />\n    <meta property="article:author" content="${SITE}/about" />` : ''
    }${page.jsonLd ? `\n    <script type="application/ld+json">${JSON.stringify(page.jsonLd).replaceAll('__MODIFIED__', modified)}</script>` : ''}
  `;
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(page.title)}</title>${head}`)
    .replace('<div id="root"></div>', `<div id="root">${page.body.replaceAll('__MODIFIED__', modified)}</div>`);
  if (page.path.startsWith('/blog/')) html = html.replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>');
  return html;
}

const pages = allPages();
for (const page of pages) {
  const dir = page.path === '/' ? dist : join(dist, page.path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), render(page));
}

const indexable = pages.filter((p) => !p.path.startsWith('/blog/'));
const lastmod = (p) => (p.published ? `${p.published}${p.published.length === 7 ? '-01' : ''}` : modified);
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable
    .map((p) => `  <url><loc>${SITE}${p.path === '/' ? '/' : p.path}</loc><lastmod>${lastmod(p)}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
);

await writeFile(
  join(dist, 'profile.json'),
  JSON.stringify(
    {
      ...personJsonLd(),
      updated: modified,
      education: facts.education,
      about: Object.fromEntries(facts.about.map(([k, v]) => [k.toLowerCase(), v])),
      projects: facts.mainProjects,
      achievements: facts.achievements,
      timeline: facts.timeline,
      now: facts.now,
      faq: facts.faq.map(([question, answer]) => ({ question, answer })),
      repositories: repos.map(({ name, description, language, url }) => ({ name, description, language, url })),
      links: L,
    },
    null,
    2,
  ) + '\n',
);

// JSON Resume (https://jsonresume.org/schema): a second machine-readable CV that resume tools and agents understand.
await writeFile(
  join(dist, 'resume.json'),
  JSON.stringify(
    {
      basics: {
        name: ID.name,
        label: ID.headline,
        email: L.email,
        url: SITE,
        summary: ID.definition,
        location: { city: 'New Delhi', countryCode: 'IN' },
        profiles: [
          { network: 'GitHub', username: 'Satyanshgaur', url: L.github },
          { network: 'LinkedIn', url: L.linkedin },
          { network: 'Kaggle', username: 'satyanshgaur1', url: L.kaggle },
          { network: 'X', username: 'ogodzee', url: L.x },
          { network: 'Codeberg', username: 'Satyanshgaur', url: L.codeberg },
        ],
      },
      education: [
        { institution: facts.education.school, studyType: 'B.Tech', area: 'Computer Science & Engineering', endDate: String(facts.education.graduating), score: String(facts.education.cgpa) },
      ],
      projects: facts.mainProjects.map((p) => ({ name: p.name, description: p.text, url: p.href })),
      awards: facts.achievements.map((a) => ({ title: a })),
      skills: [{ name: 'Tools', keywords: facts.toolsUsed }, { name: 'Focus', keywords: ID.knowsAbout }],
      meta: { canonical: `${SITE}/resume.json`, version: 'v1.0.0', lastModified: modified },
    },
    null,
    2,
  ) + '\n',
);

// ---- Markdown: the same facts as llms.txt, plus a full-content file and a markdown mirror of /about ----
const factsBlock = [
  `- Full name: ${ID.name}`,
  `- Location: ${ID.location}`,
  `- Education: ${facts.education.degree}, ${facts.education.school}, ${facts.education.cgpa} CGPA, graduating ${facts.education.graduating}`,
  `- Focus: ${ID.knowsAbout.slice(0, 6).join(', ')}`,
  `- Contact: ${L.email}`,
  `- GitHub: ${L.github}`,
  `- LinkedIn: ${L.linkedin}`,
  `- Kaggle: ${L.kaggle}`,
  `- X: ${L.x}`,
  `- Resume (PDF): ${L.resume}`,
  `- Last updated: ${modified}`,
];
const qa = facts.faq.flatMap(([q, a]) => [`### ${q}`, a, '']);
const projectLines = facts.mainProjects.map((p) => `- [${p.name}](${p.href}): ${p.text}`);
const repoLines = repos.map((r) => `- [${r.name}](${r.url})${r.language ? ` (${r.language})` : ''}: ${r.description}`);
const timelineLines = facts.timeline.map((t) => `- ${t.when}: ${t.title}.${t.text ? ` ${t.text}` : ''}${t.href ? ` ${t.href}` : ''}`);
const writingLines = blogs.map((b) => `- [${b.title}](${SITE}/minddump/${b.id}) (${b.date}): ${b.summary}`);

const aboutMd = [
  `# About ${ID.name}`,
  '',
  `> ${ID.definition}`,
  '',
  ID.notToBeConfused,
  '',
  '## Facts',
  ...factsBlock,
  '',
  '## Questions',
  ...qa,
  '## Record',
  ...facts.achievements.map((a) => `- ${a}`),
  '',
].join('\n');
await writeFile(join(dist, 'about.md'), aboutMd);

const llms = [
  `# ${ID.name}`,
  `> ${ID.definition}`,
  '',
  ID.notToBeConfused,
  '',
  '## Facts',
  ...factsBlock,
  '',
  `## Now (updated ${facts.now.updated})`,
  ...facts.now.items.map(([k, v]) => `- ${k}: ${v}`),
  '',
  '## Key work',
  ...projectLines,
  '',
  '## Record',
  ...facts.achievements.map((a) => `- ${a}`),
  '',
  '## Questions and answers',
  ...qa,
  '## Pages',
  `- [About (markdown)](${SITE}/about.md)`,
  `- [About](${SITE}/about)`,
  `- [All projects](${SITE}/projects)`,
  `- [Writing](${SITE}/minddump)`,
  `- [Profile (JSON)](${SITE}/profile.json)`,
  `- [Resume (JSON Resume)](${SITE}/resume.json)`,
  `- [Resume (PDF)](${L.resume})`,
  `- [Full content for LLMs](${SITE}/llms-full.txt)`,
  '',
  '## Optional',
  '### Timeline',
  ...timelineLines,
  '',
  '### Writing',
  ...writingLines,
  '',
  `### All public repositories (${repos.length}, descriptions from GitHub)`,
  ...repoLines,
  '',
  `### Tools used (only what a public repo shows)`,
  facts.toolsUsed.join(', '),
  '',
].join('\n');
await writeFile(join(dist, 'llms.txt'), llms);

const fullPosts = blogs.flatMap((b) => [`## ${b.title}`, `${b.date} · ${b.topic} · ${SITE}/minddump/${b.id}`, '', b.content.trim(), '']);
await writeFile(join(dist, 'llms-full.txt'), [llms, '---', '', '# Full writing', '', ...fullPosts].join('\n'));

// ---- IndexNow: tell Bing (which feeds Copilot and parts of ChatGPT search) about fresh pages. Production builds only. ----
await writeFile(join(dist, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY);
if (process.env.VERCEL_ENV === 'production') {
  try {
    const r = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(SITE).host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`,
        urlList: indexable.map((p) => SITE + (p.path === '/' ? '/' : p.path)),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    console.log(`IndexNow ping: ${r.status}`);
  } catch (e) {
    console.log('IndexNow ping skipped:', e.message);
  }
}

console.log(`prerendered ${pages.length} pages, sitemap.xml, profile.json, resume.json, llms.txt, llms-full.txt, about.md`);
await server.close();
