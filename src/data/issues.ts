import generated from './generated/github.json';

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

/** Every open issue with the "good first issue" label. Read from GitHub by scripts/fetch-github-data.mjs. */
export const issues = generated.issues as Issue[];

export const heroIssues = issues.filter((i) => i.hero);
export const featuredIssues = issues.filter((i) => i.featured);

/** Repos that have at least one good first issue, in the order the terminal footer names them. */
export const issueRepoNames = ['Apex', 'Lipi', 'Elephant'] as const;
