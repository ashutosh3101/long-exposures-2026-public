// Turns away AI crawlers by name, and serves the site to everyone else.
// Keep this list in step with robots.txt.
const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-Web', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User',
  'Google-CloudVertexBot', 'GoogleOther',
  'meta-externalagent', 'meta-externalfetcher', 'FacebookBot',
  'Amazonbot', 'Bytespider', 'CCBot', 'cohere-ai', 'cohere-training-data-crawler',
  'MistralAI-User', 'DuckAssistBot', 'YouBot', 'PetalBot', 'PanguBot',
  'AI2Bot', 'Ai2Bot-Dolma', 'Diffbot', 'ImagesiftBot', 'img2dataset',
  'Omgili', 'Webzio-Extended', 'Timpibot', 'FirecrawlAgent', 'Kangaroo Bot', 'ICC-Crawler', 'Scrapy',
];
const AI = new RegExp(AI_BOTS.join('|'), 'i');

export default {
  async fetch(request, env) {
    const isRobots = new URL(request.url).pathname === '/robots.txt';
    if (!isRobots && AI.test(request.headers.get('user-agent') || '')) {
      return new Response('AI crawlers are not allowed here.\n', {
        status: 403,
        headers: { 'content-type': 'text/plain', 'cache-control': 'no-store' },
      });
    }
    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    out.headers.set('X-Robots-Tag', 'noai, noimageai');
    return out;
  },
};
