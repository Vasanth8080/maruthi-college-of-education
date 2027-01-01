import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Astro's Cloudflare adapter emits static assets under dist-cloudflare/client.
const directory = resolve('dist-cloudflare/client');
if (!existsSync(directory)) throw new Error('Cloudflare static asset build not found');
const headers = resolve(directory, '_headers');
const previous = existsSync(headers) ? readFileSync(headers, 'utf8') : '';
writeFileSync(headers, previous.trimEnd() + '\n\n/*\n  X-Robots-Tag: noindex, nofollow\n');
writeFileSync(resolve(directory, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
