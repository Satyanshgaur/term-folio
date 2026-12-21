// Rewrites the CONTEXT block in api/ask.ts from the same data the site renders, so the AI cannot drift from the page.
// Context is inlined (not read from disk at runtime) so the serverless bundle needs no extra files.
import { createServer } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const f = await server.ssrLoadModule('/src/prerender/facts.ts');
const { repos } = await server.ssrLoadModule('/src/prerender/repos.ts');
const { blogs } = await server.ssrLoadModule('/src/data/blogs/index.ts');

const context = [
  'SATYANSH GAUR',
  `Computer science undergraduate, ${f.education.degree}, ${f.education.school}, ${f.education.cgpa} CGPA, graduating ${f.education.graduating}. Based in New Delhi, India. Working toward inference and systems engineering.`,
  '',
  'ABOUT',
  ...f.about.map(([k, v]) => `- ${k.toLowerCase()}: ${v}`),
  '',
  `NOW (updated ${f.now.updated})`,
  ...f.now.items.map(([k, v]) => `- ${k}: ${v}`),
  '',
  'RECORD',
  ...f.achievements.map((a) => `- ${a}`),
  '',
  'TIMELINE',
  ...f.timeline.map((t) => `- ${t.when}: ${t.title}.${t.text ? ` ${t.text}` : ''}`),
  '',
  'MAIN PROJECTS',
  ...f.mainProjects.map((p) => `- ${p.name}: ${p.text} (${p.href})`),
  '',
  `ALL PUBLIC REPOSITORIES (${repos.length}, descriptions from GitHub)`,
  ...repos.map((r) => `- ${r.name}${r.language ? ` [${r.language}]` : ''}: ${r.description} (${r.url})`),
  '',
  'WRITING',
  ...blogs.map((b) => `- ${b.title} (${b.date}): ${b.summary}`),
  '',
  `TOOLS (only what a public repo shows): ${f.toolsUsed.join(', ')}`,
  '',
  'CONTACT',
  `- email: ${f.links.email}`,
  `- github: ${f.links.github}`,
  `- linkedin: ${f.links.linkedin}`,
  `- resume: ${f.links.resume}`,
].join('\n');

const file = new URL('../api/ask.ts', import.meta.url);
const src = await readFile(file, 'utf8');
const next = src.replace(
  /\/\/ <context>[\s\S]*?\/\/ <\/context>/,
  `// <context>\nconst CONTEXT = ${JSON.stringify(context)};\n// </context>`,
);
if (next !== src) await writeFile(file, next);
console.log(`ask context: ${context.length} chars${next === src ? ' (unchanged)' : ' (updated)'}`);
await server.close();
