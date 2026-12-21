#!/usr/bin/env bash
# Fetches the live site as each search/AI crawler and reports what it gets. Run after any Cloudflare change.
# 200 + a page of ~10 KB means readable; 403 means Cloudflare is blocking that crawler.
SITE="${1:-https://satyansh.indevs.in}"
declare -A UA=(
  [Googlebot]="Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
  [Bingbot]="Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)"
  [GPTBot]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)"
  [OAI-SearchBot]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot"
  [ChatGPT-User]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot"
  [ClaudeBot]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)"
  [Claude-SearchBot]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; Claude-SearchBot/1.0; +https://www.anthropic.com"
  [PerplexityBot]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)"
  [Perplexity-User]="Mozilla/5.0 (compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)"
  [Google-Extended]="Mozilla/5.0 (compatible; Google-Extended)"
  [Applebot]="Mozilla/5.0 (compatible; Applebot/0.1; +http://www.apple.com/go/applebot)"
  [meta-webindexer]="meta-webindexer/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)"
)
printf "%-18s %-6s %-8s %s\n" crawler status bytes llms.txt
for name in Googlebot Bingbot GPTBot OAI-SearchBot ChatGPT-User ClaudeBot Claude-SearchBot PerplexityBot Perplexity-User Google-Extended Applebot meta-webindexer; do
  read -r code size < <(curl -s -m 20 -A "${UA[$name]}" -o /dev/null -w "%{http_code} %{size_download}" "$SITE/")
  l=$(curl -s -m 20 -A "${UA[$name]}" -o /dev/null -w "%{http_code}" "$SITE/llms.txt")
  printf "%-18s %-6s %-8s %s\n" "$name" "$code" "$size" "$l"
done
echo; echo "robots.txt served as:"; curl -s -m 15 "$SITE/robots.txt" | grep -c "Cloudflare Managed" | sed 's/^0$/  our own file (good)/; s/^[1-9].*/  Cloudflare managed block present (bad: it overrides the repo file)/'
