/**
 * /llms-full.txt — /llms.txt plus each product's short answer, full spec
 * table, where it fits and where it does not, and every FAQ answer, in
 * Estonian, Russian and English. Built by src/config/llms.ts.
 */
import type { APIRoute } from 'astro';
import { buildLlms } from '../config/llms';

export const GET: APIRoute = () =>
  new Response(buildLlms(true), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
