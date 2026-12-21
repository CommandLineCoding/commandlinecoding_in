export interface Contributor {
  login: string;
  /** Display name, only for maintainers. */
  name?: string;
  since: string;
  projects: string[];
  pullRequests: number;
}

export const maintainer: Contributor & { name: string; role: string } = {
  login: 'mrsumanbiswas',
  name: 'Suman Biswas',
  role: 'founder and maintainer',
  since: 'May 2026',
  projects: ['elephant', 'lipi', 'apex', 'axiom', 'fashio', 'openspark'],
  pullRequests: 260,
};

/** Merged pull requests per GitHub account, bots left out. Read on 21 Dec 2026.
 *  James V and Manideep Reddy have commits that are not linked to a GitHub account,
 *  so they are not listed. */
export const community: Contributor[] = [
  { login: 'ChandruWritesCode', since: 'Jun 2026', projects: ['elephant'], pullRequests: 28 },
  { login: 'Golden-Eagle07', since: 'Jul 2026', projects: ['elephant', 'fashio'], pullRequests: 8 },
  { login: 'jettysaivarun', since: 'Aug 2026', projects: ['fashio'], pullRequests: 4 },
  { login: 'Dio77799', since: 'Nov 2026', projects: ['elephant'], pullRequests: 3 },
  { login: 'Hamdan-harish', since: 'Jul 2026', projects: ['elephant'], pullRequests: 3 },
  { login: 'vitor-correia', since: 'Nov 2026', projects: ['elephant'], pullRequests: 1 },
  { login: 'pedrokGs', since: 'Aug 2026', projects: ['elephant'], pullRequests: 1 },
];

/** Everyone with a merged pull request, maintainer first. */
export const everyone: Contributor[] = [maintainer, ...community];

export const communityPullRequests = community.reduce((sum, c) => sum + c.pullRequests, 0);

export const filterProjects = [
  { key: 'elephant', label: 'Elephant' },
  { key: 'fashio', label: 'Fashio' },
  { key: 'lipi', label: 'Lipi' },
  { key: 'apex', label: 'Apex' },
] as const;

export const initials = (login: string) => login.replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase();

export const profileUrl = (login: string) => `https://github.com/${login}`;
export const avatarSrc = (login: string) => `/avatars/${login.toLowerCase()}.webp`;

export interface RecentPr {
  login: string;
  title: string;
  repo: string;
  date: string;
  url: string;
}

/** Latest merged pull requests from people outside the core team. */
export const recentlyMerged: RecentPr[] = [
  {
    login: 'Dio77799',
    title: 'Panic wipe from the lock screen or settings',
    repo: 'elephant',
    date: 'Dec 13',
    url: 'https://github.com/CommandLineCoding/Elephant/pull/492',
  },
  {
    login: 'Dio77799',
    title: 'Export your chats and account data',
    repo: 'elephant',
    date: 'Nov 30',
    url: 'https://github.com/CommandLineCoding/Elephant/pull/482',
  },
  {
    login: 'Dio77799',
    title: 'Export what the server keeps about you',
    repo: 'elephant',
    date: 'Nov 29',
    url: 'https://github.com/CommandLineCoding/Elephant/pull/469',
  },
  {
    login: 'vitor-correia',
    title: 'Fix the new chat page overflowing in landscape',
    repo: 'elephant',
    date: 'Nov 25',
    url: 'https://github.com/CommandLineCoding/Elephant/pull/466',
  },
  {
    login: 'jettysaivarun',
    title: 'Google sign-in',
    repo: 'fashio',
    date: 'Aug 24',
    url: 'https://github.com/CommandLineCoding/Fashio/pull/145',
  },
];

export const waysToHelp = [
  {
    title: 'Test a build',
    body: 'Install an Elephant release or try Lipi on your phone, then file what breaks.',
    where: 'elephant, lipi',
  },
  {
    title: 'Fix the docs',
    body: 'Correct a README or add a setup step that is missing.',
    where: 'any repo',
  },
  {
    title: 'Design screens',
    body: 'Elephant, Lipi and Apex have Figma designs, and new screens need designers.',
    where: 'figma',
  },
  {
    title: 'Read your script',
    body: 'Lipi is learning Bengali and Hindi. Native readers check how well it reads.',
    where: 'lipi',
  },
];
