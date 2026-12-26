import generated from './generated/github.json';
import sites from './project-sites.json';

const org = 'https://github.com/CommandLineCoding';

/** A project website, or nothing until the site answers (checked on every build). */
const siteIfLive = (key: keyof typeof sites) => (generated.sitesLive[key] ? sites[key] : undefined);

export type ProjectStatus = 'shipped' | 'building' | 'planning';

export interface Flagship {
  slug: 'elephant' | 'lipi' | 'apex' | 'hopwise';
  name: string;
  version: string;
  status: ProjectStatus;
  statusLabel: string;
  description: string;
  tags: string[];
  openIssues: number;
  license: string;
  repo: string;
  /** The project's own website. Empty until the site is up. */
  site?: string;
  language: string;
  /** Show as a full-width card. */
  wide?: boolean;
  /** On wide screens, put the picture on the right. */
  flip?: boolean;
}

export const flagships: Flagship[] = [
  {
    slug: 'elephant',
    name: 'Elephant',
    version: generated.release.version,
    status: 'shipped',
    statusLabel: 'Shipped',
    description:
      'Private messenger. End-to-end encrypted chats and groups on the Signal Protocol, voice and video calls, and one account on up to five devices. You can run your own server.',
    tags: ['go', 'flutter', 'signal-protocol'],
    openIssues: generated.projects.elephant.openIssues,
    license: generated.projects.elephant.license ?? 'AGPL-3.0',
    repo: `${org}/Elephant`,
    site: siteIfLive('elephant'),
    language: 'Go',
    wide: true,
  },
  {
    slug: 'lipi',
    name: 'Lipi',
    version: 'v0.1 in progress',
    status: 'building',
    statusLabel: 'Building',
    description:
      'Offline document scanner for Android. Finds the page, straightens it, cleans it up and saves a PDF, all on the phone, with no network permission.',
    tags: ['c++', 'kotlin', 'on-device ml'],
    openIssues: generated.projects.lipi.openIssues,
    license: generated.projects.lipi.license ?? 'MIT',
    repo: `${org}/lipi`,
    site: siteIfLive('lipi'),
    language: 'C++',
  },
  {
    slug: 'apex',
    name: 'Apex',
    version: 'v0.0 foundations',
    status: 'planning',
    statusLabel: 'Planning',
    description:
      'API client in Rust. Requests live in plain text files in git and run from the terminal, your editor, a desktop app or an AI agent.',
    tags: ['rust', 'lsp', 'mcp'],
    openIssues: generated.projects.apex.openIssues,
    license: generated.projects.apex.license ?? 'MIT',
    repo: `${org}/Apex`,
    site: siteIfLive('apex'),
    language: 'Rust',
  },
  {
    slug: 'hopwise',
    name: 'Hopwise',
    version: 'v0.1.0',
    status: 'shipped',
    statusLabel: 'Live',
    description:
      'Network simulator that runs in the browser, for students of Computer Networks. Build a lab from PCs, switches and routers, then step through ARP, routing, DHCP and TCP frame by frame. No account and no server.',
    tags: ['rust', 'svelte', 'webassembly'],
    openIssues: generated.projects.hopwise.openIssues,
    license: generated.projects.hopwise.license ?? 'MIT',
    repo: `${org}/hopwise`,
    site: siteIfLive('hopwise'),
    language: 'Rust',
    wide: true,
    flip: true,
  },
];

export interface OtherProject {
  name: string;
  status: ProjectStatus;
  /** Text inside the status pill. */
  statusLabel: string;
  description: string;
  href: string;
  linkLabel: string;
  /** Show the status pill only while the project's website is up. */
  statusNeedsSite?: boolean;
  /** True when the project's website answers. */
  live?: boolean;
}

export const otherProjects: OtherProject[] = [
  {
    name: 'Fashio',
    status: 'shipped',
    statusLabel: 'live demo',
    description: 'Open-source fashion marketplace: React storefront, Django REST API.',
    href: siteIfLive('fashio') ?? `${org}/Fashio`,
    linkLabel: 'Open',
    statusNeedsSite: true,
    live: Boolean(siteIfLive('fashio')),
  },
  {
    name: 'Axiom',
    status: 'building',
    statusLabel: 'v0.1.0',
    description: 'A small language with a JIT compiler, written from scratch in C++23 on LLVM.',
    href: `${org}/project-axiom`,
    linkLabel: 'Open',
  },
  {
    name: 'OpenSpark',
    status: 'shipped',
    statusLabel: 'live',
    description: 'Turns raw ideas into structured technical blueprints before anyone writes code.',
    href: siteIfLive('openspark') ?? `${org}/OpenSpark`,
    linkLabel: 'Open',
    statusNeedsSite: true,
    live: Boolean(siteIfLive('openspark')),
  },
];

export const earlyIdeas = [
  { name: 'AegisGC', href: `${org}/AegisGC` },
  { name: 'containers', href: `${org}/containers` },
  { name: 'SentinelMind', href: `${org}/SentinelMind` },
  { name: 'Eigen Way', href: `${org}/eigen-way` },
  { name: 'AethelOS', href: `${org}/AethelOS` },
  { name: 'OpenStash', href: `${org}/OpenStash` },
];

export const howWeWork = [
  {
    project: 'elephant',
    href: `${org}/Elephant`,
    title: 'Encrypted end to end',
    body: 'Chats and groups are end-to-end encrypted with the Signal Protocol, each linked device has its own safety number, and every message is padded before encryption so its size says less.',
  },
  {
    project: 'lipi',
    href: `${org}/lipi`,
    title: 'No network permission',
    body: 'The app never asks for network access. Its page detector reaches a median IoU of 0.98 and takes 15 ms a frame on a Snapdragon 865.',
  },
  {
    project: 'apex',
    href: `${org}/Apex`,
    title: 'Decisions written down first',
    body: 'Each architecture choice is written up as an open decision record with a proposal, and anyone can push back on it.',
  },
  {
    project: 'axiom',
    href: `${org}/project-axiom`,
    title: 'A lexer with no heap allocations',
    body: 'Tokens are slices of the source text, and parse errors come back as std::expected values.',
  },
];

export const roadmap = [
  {
    when: 'Dec 2026',
    project: 'lipi',
    title: 'Android app, v0.1.0',
    body: 'Scan to PDF or JPG on real phones, signed and ready for F-Droid.',
  },
  {
    when: 'Mar 2027',
    project: 'lipi',
    title: 'Bengali and Hindi text, v0.2.0',
    body: 'On-device text recognition with measured error rates, and searchable PDFs.',
  },
  {
    when: 'v1.2.0',
    project: 'elephant',
    title: 'Its own look and every language',
    body: "Elephant's own visual identity, built on design tokens, plus translations from the community.",
  },
  {
    when: 'v1.4.0',
    project: 'elephant',
    title: 'Photos, files and voice messages',
    body: 'Encrypted media and stories that disappear after 24 hours. Servers you run can turn on file storage.',
  },
  {
    when: 'v0.1',
    project: 'apex',
    title: 'The tracer bullet',
    body: 'Send a request from a plain text file, from the CLI and from one editor.',
  },
  {
    when: 'next',
    project: 'axiom',
    title: 'JIT engine and REPL',
    body: 'Type code, compile it to machine code in memory, and run it at once.',
  },
];
