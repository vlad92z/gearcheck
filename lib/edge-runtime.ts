/**
 * Helper to access Cloudflare environment bindings in edge runtime
 * This is a workaround for TypeScript not recognizing the env property on NextRequest
 */

import { NextRequest } from 'next/server';

export interface EdgeEnv {
  DB: D1Database;
}

/**
 * Get the Cloudflare environment from a NextRequest
 * Only available in edge runtime on Cloudflare Pages
 */
export function getEnv(request: NextRequest): EdgeEnv | undefined {
  // @ts-expect-error - env is available on NextRequest in Cloudflare Workers/Pages
  return request.env as EdgeEnv | undefined;
}
