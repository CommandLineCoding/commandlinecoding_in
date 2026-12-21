const org = 'https://github.com/CommandLineCoding';

/** Filter keys shown as chips on the landing page. */
export const issueFilters = [
  { key: 'rust', label: 'Rust' },
  { key: 'kotlin', label: 'Kotlin' },
  { key: 'cpp', label: 'C++' },
  { key: 'go', label: 'Go' },
  { key: 'flutter', label: 'Flutter' },
  { key: 'docs', label: 'Docs' },
  { key: 'design', label: 'Design' },
] as const;

export interface Issue {
  repo: 'elephant' | 'lipi' | 'apex';
  number: number;
  title: string;
  /** Short labels shown under the title on small screens. */
  labels: string[];
  /** Keys from issueFilters this issue matches. */
  filters: string[];
  /** Shown in the hero terminal. */
  hero?: boolean;
  /** Shown in the contribute list before a filter is chosen. */
  featured?: boolean;
}

const repoPath = { elephant: 'Elephant', lipi: 'lipi', apex: 'Apex' } as const;

export const issueUrl = (i: Pick<Issue, 'repo' | 'number'>) =>
  `${org}/${repoPath[i.repo]}/issues/${i.number}`;

/** Every open issue with the "good first issue" label, read from GitHub on 21 Dec 2026. */
export const issues: Issue[] = [
  { repo: 'elephant', number: 184, title: 'Add down migrations for 002–012', labels: ['server', 'chore'], filters: ['go'], hero: true, featured: true },
  { repo: 'apex', number: 106, title: 'Add bearer token auth', labels: ['core', 'rust'], filters: ['rust'], hero: true, featured: true },
  { repo: 'apex', number: 95, title: 'Write README, CONTRIBUTING and an architecture overview', labels: ['docs'], filters: ['docs'], featured: true },
  { repo: 'lipi', number: 167, title: 'App icon from the logomark', labels: ['android', 'design'], filters: ['kotlin', 'design'], hero: true, featured: true },
  { repo: 'lipi', number: 120, title: 'ID number validators: Aadhaar, PAN, IFSC, phone and email', labels: ['ocr', 'privacy'], filters: ['cpp'], featured: true },
  { repo: 'lipi', number: 44, title: 'fastlane metadata and F-Droid submission', labels: ['infra'], filters: ['docs'], featured: true },
  { repo: 'lipi', number: 111, title: 'Normalise Bengali and Devanagari digits in search', labels: ['ocr'], filters: ['cpp'], hero: true },
  { repo: 'apex', number: 152, title: 'Add exit codes and shell completions', labels: ['cli', 'rust'], filters: ['rust'], hero: true },
  { repo: 'apex', number: 350, title: 'Add apex init with starter templates', labels: ['cli', 'rust'], filters: ['rust'] },
  { repo: 'apex', number: 267, title: 'Add HTTP Basic auth', labels: ['core', 'rust'], filters: ['rust'] },
  { repo: 'apex', number: 105, title: 'Add API key auth (header or query)', labels: ['core', 'rust'], filters: ['rust'] },
  { repo: 'apex', number: 98, title: 'Support HTTP methods including custom ones', labels: ['core', 'rust'], filters: ['rust'] },
  { repo: 'lipi', number: 140, title: 'Page numbers, headers and footers on export', labels: ['export'], filters: [] },
  { repo: 'lipi', number: 132, title: 'Home-screen shortcuts and a Quick Settings tile', labels: ['android'], filters: ['kotlin'] },
];

export const heroIssues = issues.filter((i) => i.hero);
export const featuredIssues = issues.filter((i) => i.featured);

/** Repos that have at least one good first issue, in the order the terminal footer names them. */
export const issueRepoNames = ['Apex', 'Lipi', 'Elephant'] as const;
