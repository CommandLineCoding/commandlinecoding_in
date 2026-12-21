import generated from './generated/github.json';

export interface Contributor {
  login: string;
  /** Display name, only for maintainers. */
  name?: string;
  since: string;
  projects: string[];
  pullRequests: number;
}

const MAINTAINER_LOGIN = 'mrsumanbiswas';
const fromGithub = generated.contributors as Contributor[];
const me = fromGithub.find((c) => c.login === MAINTAINER_LOGIN);

export const maintainer: Contributor & { name: string; role: string } = {
  login: MAINTAINER_LOGIN,
  name: 'Suman Biswas',
  role: 'founder and maintainer',
  since: me?.since ?? 'May 2026',
  projects: me?.projects ?? [],
  pullRequests: me?.pullRequests ?? 0,
};

/** Merged pull requests per GitHub account, bots left out, read by scripts/fetch-github-data.mjs.
 *  Commits that are not linked to a GitHub account are not counted. */
export const community: Contributor[] = fromGithub.filter((c) => c.login !== MAINTAINER_LOGIN);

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
export const recentlyMerged: RecentPr[] = generated.recentlyMerged;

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
