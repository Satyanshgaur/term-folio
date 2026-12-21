# SEO + AEO plan: be the person recruiters and recruiter agents find

Written 2026-12-21 from four research passes plus a live audit of satyansh.indevs.in.
Sourcing is uneven: items marked **(verified)** were checked against official docs or my own tests; **(unverified)** is
practitioner consensus or inference. Nothing here promises a ranking. It removes blockers and makes the facts easy to find, verify and quote.

## 0. The one thing that matters most

Cloudflare was blocking the AI crawlers. Measured on the live site:

| Crawler | Before | Needed |
|---|---|---|
| GPTBot, ClaudeBot, PerplexityBot | **403** | 200 |
| OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Perplexity-User, Googlebot, Bingbot, Applebot | 200 | 200 |
| robots.txt | Cloudflare's managed file (about 30 AI bots `Disallow: /`, `ai-train=no`) overrides ours | our file |

`satyansh.indevs.in` is delegated to **your own** Cloudflare account (nameservers `ariadne`/`kyree`), so you can fix it (step 1).
Re-run `scripts/check-crawlers.sh` after every change; it prints the status for each crawler.

## 1. Your actions (accounts only you can touch), in order

1. **Cloudflare** (dash.cloudflare.com, zone `satyansh.indevs.in`). Everything below was checked against Cloudflare's docs and the live site on 2026-12-21; see section 6 for the full settings table.
   - **Security → Settings**, filter *Bot traffic* → **AI Crawler and Agent access policies**: set **Search**, **Agent** and **Training** all to *Allow (do not block)*. The managed robots.txt is only prepended when at least one policy is Block/Disallow, so with all three on Allow your own robots.txt is served unchanged **(verified, Cloudflare docs)**. Allow Training too if you want models to know you without searching; the tradeoff is that public content may train models.
   - Same page: leave *Personal Agents* on Allow (Cloudflare recommends it).
   - **Security → Settings**, filter *Client-side abuse* → **Email Address Obfuscation: Off.** Today Cloudflare rewrites your email in the HTML to `[email protected]` plus a JS decoder, so crawlers and agents without JS cannot read it **(verified: live HTML contains `data-cfemail`)**.
   - Verify: `bash scripts/check-crawlers.sh` (all 200, "our own file (good)"), and `curl -s https://satyansh.indevs.in/ | grep -c email-protection` should print 0.
2. **Google Search Console**: add `https://satyansh.indevs.in/` as a URL-prefix property (or DNS TXT on the zone), submit `sitemap.xml`, then URL Inspection → *Request indexing* for `/`, `/about`, `/projects`. Later, claim your knowledge panel if one appears (you cannot request one; Google builds it from the open web, a student with no press may not get one soon).
3. **Bing Webmaster Tools** (bing.com/webmasters): import the site from Search Console, submit the sitemap. Bing feeds Copilot and, in part, ChatGPT search, and has an **AI Performance** report (citations in Copilot/Bing AI, public preview since Feb 2026) **(verified)**. IndexNow pings are already wired into the production build.
4. **One identical bio everywhere**: answer engines verify a person by cross-source consistency. Use this one line on GitHub, LinkedIn, Kaggle, Hugging Face, X, dev.to, and put `https://satyansh.indevs.in` in every website field:
   > Satyansh Gaur: CS undergrad (GGSIPU '28), New Delhi. LLM inference & systems: C++/CUDA, Rust, PEFT. Kaggle 2x bronze, 2x hackathon winner.
5. **GitHub profile bio** (currently "I'm interested in how LLM's run on different hardware", which matches no recruiter query): paste the line above (limit 160 chars: trim "2x hackathon winner" if needed). Keep Name = Satyansh Gaur, Location = New Delhi, Website = the site.
6. **Run `bash scripts/github-seo.sh`** after reading it. It sets keyword descriptions + topics on 7 repos. Today 6 flagship repos have **no topics**, and GitHub search and recruiter tools read name, description and topics first **(verified, GitHub docs)**. Also add a license to PIPEPYE and PEFT-Benchmarking (they have none; a missing license makes some recruiters and companies skip a repo).
7. **LinkedIn** (recruiters' AI search turns headline, skills and About into filters **(verified, LinkedIn docs)**):
   - Headline: `LLM Inference & Systems | C++/CUDA, Rust, PEFT | CS UG '28 (GGSIPU) | Kaggle 2x Bronze | 2x Hackathon Winner`
   - About, first two lines (the preview): the bio sentence above plus "Built: PIPEPYE (GPU LP/MILP solver), makaar (offline handwriting-to-LaTeX, 1.5k+ downloads), vaad, PEFT benchmarks." Then links to the site, GitHub, resume.
   - Skills: add 30+, pin CUDA, C++, PyTorch. Location New Delhi. Featured: site, PIPEPYE, makaar, one write-up. Open to Work: **recruiter-only** visibility (LinkedIn help doc) unless you want the public banner.
8. **Hugging Face** (profile + a dataset/model card for PEFT-Benchmarking results) and **Kaggle** (bio, link site) for ML recruiters. **dev.to / Hashnode**: cross-post the 5 posts with `canonical_url` pointing at the site's `/minddump/...` URLs.
9. **Use the work as search bait**, once each: Show HN for PIPEPYE or makaar with the benchmark table; r/LocalLLaMA / r/CUDA posts with numbers; the monthly HN "Who wants to be hired" thread. The strongest signal for inference roles is merged PRs to llama.cpp, vLLM, SGLang or similar (start with docs and benchmark fixes) **(unverified, but consistent across sources)**.
10. **Citable artifacts**: CITATION.cff plus Zenodo DOIs (connect GitHub to Zenodo) for PIPEPYE and the PEFT benchmarks; an ORCID. A technical report on Zenodo is easier than arXiv (arXiv first submission needs an endorsement).

## 2. Already shipped in the repo (this change)

- **Entity-first pages**: home `<h1>`/title "Satyansh Gaur: LLM Inference & Systems Engineer (CUDA, C++)", a one-sentence definition, a "not to be confused with other people named Satyansh Gaur" line, a Q&A block, and a dedicated `/about` page.
- **Structured data**: `Person` with a stable `@id`, `knowsAbout`, `sameAs`, `disambiguatingDescription`; `ProfilePage` (with `dateModified`) on `/` and `/about`; `FAQPage` on `/about`; `WebSite`; `CollectionPage`/`ItemList` of `SoftwareSourceCode` on `/projects`; `BlogPosting` on posts; `rel="me"` links to your profiles.
- **AI-readable files**, all generated from one data source so they cannot drift: `/llms.txt` (summary, facts, key work, Q&A, pages), `/llms-full.txt` (plus all five posts in full), `/about.md` (markdown mirror), `/profile.json`, `/resume.json` (JSON Resume), linked from `<head>`.
  Honest note on llms.txt: Ahrefs found 97% of such files got zero requests and a 300k-domain study found no citation lift **(verified, secondary)**. It is cheap and kept, but the real wins are sections 0 and 1.
- **robots.txt** allowing every search, retrieval and training crawler by name (only effective once step 1 is done).
- **Sitemap** with truthful `lastmod` (last content commit, post dates for posts; Google ignores a lastmod that always changes).
- **IndexNow** ping on each production deploy (Bing and partners; Google does not support it).
- **Titles and descriptions** with the target keywords; canonical on every route; one `<h1>` per page.

## 3. Domain: the biggest structural decision

`indevs.in` is a free namespace run by a third party (Stackryze). Google does not penalise new TLDs **(verified)**, but you are building your name's authority on a domain you do not own and the host can change terms. Strongly consider `satyanshgaur.com` or `.dev` (about the cost of a coffee a year): make it canonical, 301 every old URL page-to-page and keep the redirects 180+ days, add both properties to Search Console, update every profile link and the `SITE` constant in `src/prerender/facts.ts`. Do it before you put effort into backlinks.

## 4. Measure (monthly, 15 minutes)

Run these prompts in ChatGPT, Perplexity, Gemini, Claude and Copilot and note: named? cited? correct?
1. Who is Satyansh Gaur?
2. Satyansh Gaur New Delhi CUDA
3. Find early-career engineers who write CUDA kernels or GPU solvers, India or remote
4. Who built an offline handwriting to LaTeX app called makaar?
5. Students with LLM inference or small-model projects, class of 2028, India
6. Hackathon winners Elastic Google Cloud Hacknight Delhi 2026
7. Who benchmarked LoRA vs prefix tuning on MRPC with seed variance?
8. Candidate for an LLM inference internship, New Delhi
9. Who wrote "Why LoRA collapsed on MRPC"?
10. Satyansh Gaur resume

Plus: Bing Webmaster AI Performance report, Search Console performance (queries containing your name), and `scripts/check-crawlers.sh`.

## 5. Do not

- Buy links, fake reviews or keyword-stuff: it is detectable and it poisons the one asset you are building (a consistent, checkable identity).
- Create a Wikidata/Wikipedia entry: a student without independent coverage fails notability and it would be deleted **(unverified)**.
- Claim anything on the site, LinkedIn or GitHub that the evidence does not support. Recruiter agents cross-check sources, and the site's claims are already written to be checkable.

## 6. Every Cloudflare setting worth touching (researched 2026-12-21)

Evidence: **V** = verified in Cloudflare docs and/or by testing the live site; **U** = from general knowledge, not checked.

| # | Setting (dashboard) | Do | Why / evidence |
|---|---|---|---|
| 1 | Security → Settings → AI Crawler and Agent access policies | Search, Agent, Training = **Allow** | GPTBot/ClaudeBot/PerplexityBot return 403 today; managed robots.txt overrides ours. **V** |
| 2 | Same page → Bot Preference Sync | Leave on; harmless once all policies Allow | Only prepends when something is Block/Disallow. **V** |
| 3 | Security → Settings → Client-side abuse → **Email Address Obfuscation** | **Off** | Hides your email from every non-JS crawler and agent. **V** (live HTML) |
| 4 | Security → Settings → **Browser integrity check** | Off (or a skip rule) | Python's default `urllib` UA gets `error code: 1010` / 403. Cloudflare says to fix by sending a descriptive UA, but you cannot control third-party agents. Low risk on a static portfolio. **V** |
| 5 | Security → Settings → **Bot fight mode** | Off, or at least confirm it is not challenging agents | It issues CPU-heavy challenges and cannot be bypassed with WAF skip rules. Tests with curl/python-requests/Go/node fetch all returned 200, so it is not blocking those today. **V** |
| 6 | Security → Settings → AI Labyrinth | Keep off | Adds hidden nofollow honeypot links for non-compliant crawlers; none are present now. **V** |
| 7 | Security → WAF custom rules / Rate limiting | Make sure nothing challenges `/`, `/llms*.txt`, `*.md`, `*.json`, `/sitemap.xml` | A challenge page is invisible to every crawler. Currently none observed. **V** |
| 8 | AI Crawl Control → Analytics / robots.txt tracking | Turn on and read monthly | Shows which AI crawlers actually visit and whether they obey robots.txt: your measurement tool. **V** |
| 9 | Caching → Configuration → **Crawler Hints** | Optional; free | Sends changed URLs to IndexNow, but only on cache `MISS` with a 200; your HTML is `cf-cache-status: DYNAMIC` so it would rarely fire. Our build already pings IndexNow on every production deploy. **V** |
| 10 | Rules → Configuration Rules → **Markdown for Agents** | Only if you are on Pro+ | Converts HTML to Markdown for `Accept: text/markdown`; needs Pro/Business/Enterprise. On Free, `/about.md` and `/llms.txt` already cover it. **V** |
| 11 | AI Search → *Search for Agents* (the dialog you opened) | Optional, low value | Instance indexes the site and exposes an MCP endpoint for agents; no effect on Google/ChatGPT/Perplexity discovery. Billing began 2026-12-01; the included monthly allowance (1,000 semantic + 1,000 full-text queries, 500 pages crawled per day on Workers Free) is plenty for a 25-page site. Any name works; use `satyansh-portfolio`. **V** |
| 12 | Rules → Transform Rules → Response headers | Optional: add `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` | Today only HSTS is sent. Security headers are a minor trust/quality signal, not a ranking factor. **U** |
| 13 | DNS → DNSSEC | On, if the delegation allows | Integrity of the zone; not an SEO lever. **U** |
| 14 | SSL/TLS → mode Full (strict), Always Use HTTPS | Keep | HTTPS is already enforced with HSTS 2y. **V** (headers) |
| 15 | Speed → Rocket Loader / Auto Minify | Keep off | Rocket Loader rewrites script tags (`data-cfasync` is already present from the email decoder); not needed for a prerendered site and it can delay JSON-LD-adjacent scripts. **U** |
| 16 | Rules → Redirect Rules (Bulk Redirects) | Use when you move to your own domain | Page-to-page 301s for 180+ days. **U** (Google site-move docs cover the redirect advice) |
| 17 | Analytics → Web Analytics | Optional | Privacy-friendly traffic numbers without cookies. **U** |

Already fine (tested): HTTP/3, Brotli, LinkedIn/X/Slack/WhatsApp/Facebook/Discord preview bots all get the page and `og.png` (200).
