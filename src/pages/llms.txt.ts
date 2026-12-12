/**
 * /llms.txt — a plain-text summary of the company, products, prices and
 * delivery for AI assistants and crawlers, in Estonian, Russian and English.
 * Built by src/config/llms.ts from the same translations and config as the
 * pages, never written by hand. The long version is /llms-full.txt.
 */
import type { APIRoute } from 'astro';
import { buildLlms } from '../config/llms';

export const GET: APIRoute = () =>
  new Response(buildLlms(false), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
