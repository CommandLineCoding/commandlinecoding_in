/**
 * Reads public data for the CommandLineCoding organisation from the GitHub API and writes
 * src/data/generated/github.json. The site build reads that file.
 *
 * Run it with a token to avoid rate limits:
 *   GITHUB_TOKEN=$(gh auth token) npm run data:refresh
 * In GitHub Actions the built-in GITHUB_TOKEN is enough.
 *
 * The file is only replaced when every request succeeded, so a failed run keeps the last good data.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outFile = path.join(root, 'src/data/generated/github.json');
const avatarDir = path.join(root, 'public/avatars');
const sitesFile = path.join(root, 'src/data/project-sites.json');

const ORG = 'CommandLineCoding';
/** Accounts that count as the core team. Everyone else with a merged pull request is "the community". */
const CORE_TEAM = ['mrsumanbiswas'];
/** Repository name to the project key used on the site. Repositories not listed use their own name. */
const PROJECT_KEY = {
  Elephant: 'elephant',
  lipi: 'lipi',
  Apex: 'apex',
  Fashio: 'fashio',
  'project-axiom': 'axiom',
  OpenSpark: 'openspark',
};
/** Repositories whose open issues and licence are shown on the project cards. */
const FLAGSHIPS = { elephant: 'Elephant', lipi: 'lipi', apex: 'Apex', hopwise: 'hopwise' };
const RELEASE_REPO = 'Elephant';

const token = process.env.GITHUB_TOKEN;
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'commandlinecoding-site-build',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function api(url) {
  const res = await fetch(url.startsWith('http') ? url : `https://api.github.com${url}`, { headers });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.json();
}

/**
 * Decides whether a project website is up and returns the reason, for the build log.
 * - A page that answers, or a Cloudflare 403/429 (the site exists but blocks this request): live.
 * - No DNS record, or a 404 or server error that repeats: not live.
 * - Anything unclear, such as a timeout: keep the value from the last saved data, so one bad
 *   request from the build machine does not hide a working link.
 */
async function checkSite(url, previous) {
  let note = 'no answer';
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        redirect: 'follow',
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; commandlinecoding-site-build)' },
        signal: AbortSignal.timeout(15000),
      });
      if (res.status < 400) return { live: true, note: String(res.status) };
      if (res.status === 403 || res.status === 429) return { live: true, note: `${res.status}, blocked but the site exists` };
      note = String(res.status);
    } catch (err) {
      const code = err.cause?.code ?? err.name;
      if (code === 'ENOTFOUND') return { live: false, note: 'no DNS record' };
      note = `unclear (${code})`;
    }
  }
  if (note.startsWith('unclear')) return { live: previous ?? false, note: `${note}, keeping the last saved value` };
  return { live: false, note };
}

async function paginate(url) {
  const items = [];
  for (let page = 1; page < 60; page++) {
    const batch = await api(`${url}${url.includes('?') ? '&' : '?'}per_page=100&page=${page}`);
    items.push(...batch);
    if (batch.length < 100) break;
  }
  return items;
}

const monthYear = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const monthDay = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const dayMonthYear = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** "feat(mob): add x" and "[CHORE]: add x" become "Add x". Backticks are dropped. */
function cleanTitle(title, alwaysCapitalise = false) {
  const first = title.split('\n')[0];
  const stripped = first
    .replace(/^\[[A-Za-z ]+\]:?\s*/, '')
    .replace(/^(feat|fix|chore|docs|refactor|test|ci|perf|style|build)(\([^)]*\))?!?:\s*/i, '');
  let t = stripped.replace(/`/g, '').trim();
  if (alwaysCapitalise || stripped !== first) t = t.charAt(0).toUpperCase() + t.slice(1);
  if (t.length > 80) t = t.slice(0, 80).replace(/\s+\S*$/, '') + '…';
  return t;
}

const keyFor = (repo) => PROJECT_KEY[repo] ?? repo.toLowerCase();
const PROJECT_KEYS = new Set(Object.values(PROJECT_KEY));

async function main() {
  // Organisation and repositories
  const org = await api(`/orgs/${ORG}`);
  const repos = await paginate(`/orgs/${ORG}/repos?type=public`);
  const firstCreated = repos.map((r) => r.created_at).sort()[0];

  // Every merged pull request, repository by repository (no search-result cap)
  const merged = [];
  for (const repo of repos) {
    const pulls = await paginate(`/repos/${ORG}/${repo.name}/pulls?state=closed`);
    for (const pr of pulls) {
      if (!pr.merged_at) continue;
      merged.push({
        login: pr.user?.login ?? 'unknown',
        isBot: pr.user?.type === 'Bot' || /\[bot\]$/.test(pr.user?.login ?? ''),
        repo: repo.name,
        title: pr.title,
        url: pr.html_url,
        mergedAt: pr.merged_at,
      });
    }
  }

  // Contributors: merged pull requests per account, bots left out
  const byLogin = new Map();
  for (const pr of merged.filter((p) => !p.isBot)) {
    const entry = byLogin.get(pr.login) ?? { login: pr.login, pullRequests: 0, first: pr.mergedAt, projects: new Set() };
    entry.pullRequests += 1;
    if (pr.mergedAt < entry.first) entry.first = pr.mergedAt;
    if (PROJECT_KEYS.has(keyFor(pr.repo))) entry.projects.add(keyFor(pr.repo));
    byLogin.set(pr.login, entry);
  }
  const contributors = [...byLogin.values()]
    .map((c) => ({ login: c.login, pullRequests: c.pullRequests, since: monthYear(c.first), projects: [...c.projects].sort() }))
    .sort((a, b) => b.pullRequests - a.pullRequests || a.login.localeCompare(b.login));

  // Latest merged pull requests from people outside the core team
  const recentlyMerged = merged
    .filter((p) => !p.isBot && !CORE_TEAM.includes(p.login) && !/^merge /i.test(p.title) && p.title.split('\n')[0].length <= 80 && !p.title.trimEnd().endsWith('…'))
    .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt))
    .slice(0, 5)
    .map((p) => ({ login: p.login, title: cleanTitle(p.title, true), repo: keyFor(p.repo), date: monthDay(p.mergedAt), url: p.url }));

  // Open good first issues
  const gfi = await api(`/search/issues?q=${encodeURIComponent(`org:${ORG} label:"good first issue" state:open is:issue`)}&per_page=100`);
  const issueRepoKeys = { Elephant: 'elephant', lipi: 'lipi', Apex: 'apex' };
  const issues = gfi.items
    .filter((i) => issueRepoKeys[i.repository_url.split('/').pop()])
    .map((i) => {
      const repo = issueRepoKeys[i.repository_url.split('/').pop()];
      const names = i.labels.map((l) => l.name.toLowerCase());
      const areas = names.filter((n) => /^area:\s*/.test(n)).map((n) => n.replace(/^area:\s*/, ''));
      const filters = new Set();
      if (repo === 'apex' && !(areas.length && areas.every((a) => a === 'docs'))) filters.add('rust');
      if (repo === 'elephant' && areas.some((a) => /server|backend/.test(a))) filters.add('go');
      if (repo === 'elephant' && areas.some((a) => /mobile|app|client/.test(a))) filters.add('flutter');
      if (repo === 'lipi' && areas.includes('android')) filters.add('kotlin');
      if (repo === 'lipi' && areas.some((a) => /ocr|core|ml/.test(a))) filters.add('cpp');
      if (names.some((n) => /docs|documentation/.test(n)) || areas.includes('docs')) filters.add('docs');
      if (areas.includes('design')) filters.add('design');
      const labels = [...areas, ...(names.includes('chore') ? ['chore'] : [])];
      return { repo, number: i.number, title: cleanTitle(i.title), labels: [...new Set(labels)], filters: [...filters] };
    });

  // Pick a spread across the repositories: 5 for the hero terminal, 6 for the contribute list.
  const order = ['elephant', 'apex', 'lipi'];
  const queues = order.map((r) => issues.filter((i) => i.repo === r).sort((a, b) => a.number - b.number));
  const spread = [];
  while (queues.some((q) => q.length)) for (const q of queues) if (q.length) spread.push(q.shift());
  const hero = new Set(spread.slice(0, 5).map((i) => i.number + i.repo));
  const featured = new Set(spread.slice(0, 6).map((i) => i.number + i.repo));
  const orderedIssues = spread.map((i) => ({
    ...i,
    ...(hero.has(i.number + i.repo) ? { hero: true } : {}),
    ...(featured.has(i.number + i.repo) ? { featured: true } : {}),
  }));

  // Project cards: open issues, licence
  const projects = {};
  for (const [key, repo] of Object.entries(FLAGSHIPS)) {
    const open = await api(`/search/issues?q=${encodeURIComponent(`repo:${ORG}/${repo} is:issue is:open`)}&per_page=1`);
    const license = await api(`/repos/${ORG}/${repo}/license`).catch(() => null);
    projects[key] = { openIssues: open.total_count, license: license?.license?.spdx_id ?? null };
  }

  // Which project websites respond. A link to a site is only shown once its site is up.
  const sites = JSON.parse(fs.readFileSync(sitesFile, 'utf8'));
  const sitesLive = {};
  const previousLive = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')).sitesLive ?? {} : {};
  for (const [key, url] of Object.entries(sites)) {
    const result = await checkSite(url, previousLive[key]);
    sitesLive[key] = result.live;
    console.log(`site check: ${key} ${result.live ? 'live' : 'not live'} (${result.note})`);
  }

  // Latest release
  const rel = await api(`/repos/${ORG}/${RELEASE_REPO}/releases/latest`);

  const data = {
    fetchedAt: new Date().toISOString(),
    org: {
      publicRepos: org.public_repos,
      mergedPullRequests: merged.length,
      firstCommit: monthYear(firstCreated),
    },
    release: {
      name: RELEASE_REPO,
      version: rel.tag_name.replace(/^v/, ''),
      dateLabel: dayMonthYear(rel.published_at),
      shortDate: monthDay(rel.published_at),
      url: rel.html_url,
    },
    projects,
    sitesLive,
    issues: orderedIssues,
    contributors,
    recentlyMerged,
  };

  // Avatars for anyone new, saved next to the existing ones
  const { default: sharp } = await import('sharp');
  fs.mkdirSync(avatarDir, { recursive: true });
  for (const c of contributors) {
    const file = path.join(avatarDir, `${c.login.toLowerCase()}.webp`);
    if (fs.existsSync(file)) continue;
    try {
      const res = await fetch(`https://github.com/${c.login}.png?size=120`);
      if (!res.ok) throw new Error(String(res.status));
      await sharp(Buffer.from(await res.arrayBuffer())).resize(112, 112).webp({ quality: 82 }).toFile(file);
      console.log(`saved avatar for ${c.login}`);
    } catch (err) {
      console.warn(`no avatar for ${c.login}: ${err.message} (initials will show instead)`);
    }
  }

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile + '.tmp', JSON.stringify(data, null, 2) + '\n');
  fs.renameSync(outFile + '.tmp', outFile);
  console.log(`wrote ${path.relative(root, outFile)}: ${contributors.length} contributors, ${orderedIssues.length} open good first issues, ${merged.length} merged pull requests`);
}

main().catch((err) => {
  console.error(`::warning::GitHub data refresh failed, keeping the last saved data. ${err.message}`);
  process.exit(1);
});
