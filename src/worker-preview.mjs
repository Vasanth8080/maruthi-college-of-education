// Cloudflare-only entrypoint; mark every on-demand response non-indexable.
import { handle } from '@astrojs/cloudflare/handler';

export default {
  async fetch(request, env, ctx) {
    const response = await handle(request, env, ctx);
    const headers = new Headers(response.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
