// Runs after `vite build`: writes real HTML (head + content) for every route into dist/,
// plus sitemap.xml and profile.json. The React app still takes over on load.
import { createServer } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://satyansh.indevs.in';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { allPages, personJsonLd, canonicalPath: canon } = await server.ssrLoadModule('/src/prerender/render.ts');
const facts = await server.ssrLoadModule('/src/prerender/facts.ts');
const server2 = server;
const { repos } = await server.ssrLoadModule('/src/prerender/repos.ts');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const template = await readFile(join(dist, 'index.html'), 'utf8');
const ogImage = `${SITE}/og.png`;

function render(page) {
  const canonicalPath = canon(page.path);
  const url = SITE + (canonicalPath === '/' ? '/' : canonicalPath);
  const head = `
    <meta name="description" content="${esc(page.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:site_name" content="Satyansh Gaur" />
    <meta property="og:type" content="${page.type}" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(page.title)}" />
    <meta name="twitter:description" content="${esc(page.description)}" />
    <meta name="twitter:image" content="${ogImage}" />
    <meta name="twitter:site" content="@ogodzee" />${
      page.published ? `\n    <meta property="article:published_time" content="${page.published}" />` : ''
    }${page.jsonLd ? `\n    <script type="application/ld+json">${JSON.stringify(page.jsonLd)}</script>` : ''}
  `;
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(page.title)}</title>${head}`)
    .replace('<div id="root"></div>', `<div id="root">${page.body}</div>`);
  if (page.path.startsWith('/blog/')) html = html.replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>');
  return html;
}

const pages = allPages();
for (const page of pages) {
  const dir = page.path === '/' ? dist : join(dist, page.path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), render(page));
}

const today = new Date().toISOString().slice(0, 10);
const urls = pages.filter((p) => !p.path.startsWith('/blog/')).map((p) => (p.path === '/' ? '/' : p.path));
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
);

await writeFile(
  join(dist, 'profile.json'),
  JSON.stringify(
    {
      ...personJsonLd(),
      updated: today,
      education: facts.education,
      projects: facts.mainProjects,
      achievements: facts.achievements,
      timeline: facts.timeline,
      now: facts.now,
      repositories: repos.map(({ name, description, language, url }) => ({ name, description, language, url })),
      links: facts.links,
    },
    null,
    2,
  ) + '\n',
);
// llms.txt is generated from the same data as the page, so the two cannot drift.
const { blogs } = await server2.ssrLoadModule('/src/data/blogs/index.ts');
const L = facts.links;
const llms = [
  '# Satyansh Gaur',
  '> Computer science undergraduate in New Delhi working toward inference and systems engineering. Claims link to evidence where a public page exists.',
  '',
  `- Site: ${SITE}`,
  `- Structured profile: ${SITE}/profile.json`,
  `- Resume: ${L.resume}`,
  `- Contact: ${L.email}`,
  `- GitHub: ${L.github}`,
  `- Codeberg: ${L.codeberg}`,
  `- LinkedIn: ${L.linkedin}`,
  `- X: ${L.x}`,
  `- Kaggle: ${L.kaggle}`,
  '',
  '## Education',
  `${facts.education.school}, ${facts.education.degree}, ${facts.education.cgpa} CGPA, graduating ${facts.education.graduating}.`,
  '',
  '## Record',
  ...facts.achievements.map((a) => `- ${a}`),
  '',
  `## Now (updated ${facts.now.updated})`,
  ...facts.now.items.map(([l, t]) => `- ${l}: ${t}`),
  '',
  '## Timeline',
  ...facts.timeline.map((t) => `- ${t.when}: ${t.title}.${t.text ? ` ${t.text}` : ''}${t.href ? ` ${t.href}` : ''}`),
  '',
  '## Projects (public repos)',
  ...facts.mainProjects.map((p) => `- ${p.name}: ${p.text} ${p.href}`),
  '',
  `## All public repositories (${repos.length}), descriptions from GitHub: ${SITE}/projects`,
  ...repos.map((r) => `- ${r.name}: ${r.description} ${r.url}`),
  '',
  '## Tools used (only what a repo shows)',
  facts.toolsUsed.join(', '),
  '',
  '## Writing',
  ...blogs.map((b) => `- ${b.title} (${b.date}): ${SITE}/minddump/${b.id}`),
  '',
].join('\n');
await writeFile(join(dist, 'llms.txt'), llms);
console.log(`prerendered ${pages.length} pages, sitemap.xml, profile.json, llms.txt`);
await server.close();
