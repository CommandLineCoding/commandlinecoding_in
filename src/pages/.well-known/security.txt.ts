import type { APIRoute } from 'astro';
import { site } from '../../data/site';

// RFC 9116 requires an Expires date. It is set one year ahead on every build.
const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();

export const GET: APIRoute = () => {
  const lines = [
    `Contact: mailto:${site.securityEmail}`,
    'Contact: https://github.com/CommandLineCoding/Elephant/security/advisories',
    `Expires: ${expires}`,
    'Preferred-Languages: en',
    `Canonical: ${site.url}/.well-known/security.txt`,
    `Policy: ${site.securityUrl}`,
  ];
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
