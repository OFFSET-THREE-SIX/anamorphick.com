import type { APIRoute } from 'astro';
import { langPaths, getLang } from '../../i18n/paths';
import { searchIndex } from '../../lib/search';

export const getStaticPaths = langPaths;
export const GET: APIRoute = ({ params }) => new Response(JSON.stringify(searchIndex(getLang(params))), { headers: { 'Content-Type': 'application/json' } });
