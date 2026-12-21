export const site = {
  name: 'Command Line Coding',
  url: 'https://commandlinecoding.in',
  description:
    'Open-source apps and tools built in public: Elephant, Lipi, Apex, Axiom and more.',
  github: 'https://github.com/CommandLineCoding',
  githubHandle: 'github.com/commandlinecoding',
  /** First-time contributors start here. */
  issuesUrl:
    'https://github.com/search?q=org%3ACommandLineCoding+label%3A%22good+first+issue%22+state%3Aopen&type=issues',
  roadmapUrl: 'https://github.com/orgs/CommandLineCoding/projects',
  discussionsUrl: 'https://github.com/CommandLineCoding/Elephant/discussions',
  codeOfConductUrl:
    'https://github.com/CommandLineCoding/Elephant/blob/main/CODE_OF_CONDUCT.md',
  securityUrl: 'https://github.com/CommandLineCoding/Elephant/blob/main/SECURITY.md',
  email: 'info@commandlinecoding.in',
  /** Vulnerability reports. Published in /.well-known/security.txt. */
  securityEmail: 'security@commandlinecoding.in',
  /** Private code of conduct reports. */
  conductEmail: 'conduct@commandlinecoding.in',
  youtubeUrl: 'https://www.youtube.com/@CommandLineCoding',
  instagramUrl: 'https://www.instagram.com/CommandLineCoding/',
  /** Set these when the links exist. Anything left empty is hidden from the pages. */
  discordUrl: '',
  linkedinUrl: 'https://www.linkedin.com/company/commandlinecoding/',
  /** The sponsorship sections stay hidden until sponsorship and the coffee link are set up. */
  showSupport: false,
} as const;

export const nav = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Roadmap', href: '/#roadmap' },
  { label: 'Contribute', href: '/#contribute' },
  { label: 'Contributors', href: '/contributors/' },
  { label: 'Community', href: '/#community' },
] as const;

/** Counts read from GitHub on 21 Dec 2026. Counts that can be worked out from the lists
 *  (issues, contributors, outside PRs) are not stored here. */
export const github = {
  publicRepos: 15,
  mergedPullRequests: 314,
  firstCommit: 'May 2026',
} as const;

export const release = {
  name: 'Elephant',
  version: '1.0.0',
  dateLabel: '16 Dec 2026',
  shortDate: 'Dec 16',
  url: 'https://github.com/CommandLineCoding/Elephant/releases/tag/v1.0.0',
} as const;
