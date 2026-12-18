import { GET as guitarServicesLlmsTxt } from '../guitar-services-llms.txt/route';

export const runtime = 'edge';

/**
 * guitar.services/agents.md and /AGENTS.md (rewritten here by middleware.ts).
 * Agents probe /agents.md the way they probe /llms.txt, so this re-serves that
 * host's llms.txt body rather than keeping a copy that could drift. Labelled
 * as Markdown and kept out of search so it does not compete with llms.txt.
 */
export async function GET() {
  const llms = await guitarServicesLlmsTxt();
  return new Response(await llms.text(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'X-Robots-Tag': 'noindex',
    },
  });
}
