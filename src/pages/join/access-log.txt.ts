import type { APIRoute } from 'astro';
import { SAMPLE_LOG } from '../../data/sample-log';

export const GET: APIRoute = () =>
  new Response(SAMPLE_LOG, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
