import data from '../data/repos.json';

export interface Repo {
  name: string;
  description: string;
  language: string | null;
  stars: number;
  url: string;
  homepage: string | null;
  pushed: string;
}

// The five featured projects lead, in that order; the rest follow by last push.
const FEATURED = ['makaar', 'vaad', 'PIPEPYE', 'RainCast', 'PEFT-Benchmarking'];
const rank = (r: Repo) => (FEATURED.includes(r.name) ? FEATURED.indexOf(r.name) : FEATURED.length);

export const repoSync: string = data.synced;
export const repos: Repo[] = [...(data.repos as Repo[])].sort((a, b) => rank(a) - rank(b) || b.pushed.localeCompare(a.pushed));
