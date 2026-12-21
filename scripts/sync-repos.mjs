// Pulls the public repos from GitHub into src/data/repos.json. Run `npm run sync:repos` to refresh.
// Kept: non-fork, non-archived repos that have a GitHub description, minus the profile README repo.
import { writeFile } from 'node:fs/promises';

const USER = 'Satyanshgaur';
// GitHub's language guess is wrong for a few repos (PIPEPYE shows up as "Mathematical Programming System").
const LANG_FIX = { PIPEPYE: 'C++ / CUDA' };

const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&type=owner&sort=pushed`, {
  headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'term-folio-sync' },
});
if (!res.ok) throw new Error(`GitHub API ${res.status}`);
const all = await res.json();

const repos = all
  .filter((r) => !r.fork && !r.archived && !r.private && r.description?.trim() && r.name !== USER)
  .map((r) => ({
    name: r.name,
    description: r.description.trim(),
    language: LANG_FIX[r.name] ?? r.language ?? null,
    stars: r.stargazers_count,
    url: r.html_url,
    homepage: r.homepage || null,
    pushed: r.pushed_at.slice(0, 10),
  }));

await writeFile(new URL('../src/data/repos.json', import.meta.url), JSON.stringify({ synced: new Date().toISOString().slice(0, 10), repos }, null, 2) + '\n');
console.log(`${repos.length} of ${all.length} public repos written`);
