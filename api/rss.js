// RSS general de Gamarra TV: reúne todas las noticias publicadas de todas las categorías.
const SUPABASE_URL = 'https://hjexlltqhjdmlwxgptpj.supabase.co';
const SUPABASE_KEY = 'sb_publishable_tXJAIc_OeskuGOgXB_7pfg_HyVjbGsF';
const SITE_URL = 'https://gamarra-tv.vercel.app';
const SITE_NAME = 'Gamarra TV';
const PAGE_SIZE = 1000;

function xmlEscape(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function cdata(value) {
  return `<![CDATA[${String(value ?? '').replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;
}

function slugify(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function absoluteUrl(value) {
  try { return new URL(String(value || ''), SITE_URL).href; }
  catch { return ''; }
}

async function getAllPublishedNews() {
  const all = [];
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const endpoint = new URL(`${SUPABASE_URL}/rest/v1/noticias`);
    endpoint.search = new URLSearchParams({
      select: 'id,titulo,resumen,contenido,imagen_url,categoria,publicada,created_at,slug',
      publicada: 'eq.true',
      order: 'created_at.desc',
      limit: String(PAGE_SIZE),
      offset: String(offset)
    }).toString();

    const response = await fetch(endpoint, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        Accept: 'application/json'
      }
    });
    if (!response.ok) throw new Error(`Supabase HTTP ${response.status}: ${await response.text()}`);
    const batch = await response.json();
    all.push(...batch);
    if (batch.length < PAGE_SIZE) break;
  }
  return all;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    res.statusCode = 405;
    return res.end('Method Not Allowed');
  }

  try {
    const news = await getAllPublishedNews();
    const now = new Date().toUTCString();
    const items = news.map(article => {
      const title = article.titulo || 'Noticia de Gamarra TV';
      const slug = article.slug || slugify(title) || article.id;
      const url = `${SITE_URL}/noticia/${encodeURIComponent(String(slug))}`;
      const description = article.resumen || String(article.contenido || '').replace(/\s+/g, ' ').trim().slice(0, 500);
      const published = article.created_at ? new Date(article.created_at) : new Date();
      const pubDate = Number.isNaN(published.getTime()) ? now : published.toUTCString();
      const image = absoluteUrl(article.imagen_url);
      const category = article.categoria ? `<category>${xmlEscape(article.categoria)}</category>` : '';
      const enclosure = image ? `<enclosure url="${xmlEscape(image)}" type="${/\.(png|webp)$/i.test(image) ? (image.toLowerCase().endsWith('.png') ? 'image/png' : 'image/webp') : 'image/jpeg'}" />` : '';
      const imageHtml = image ? `<p><img src="${xmlEscape(image)}" alt="${xmlEscape(title)}" /></p>` : '';
      const body = `${imageHtml}<p>${xmlEscape(description)}</p>${article.contenido ? `<div>${xmlEscape(article.contenido).replace(/\r?\n/g, '<br />')}</div>` : ''}<p><a href="${xmlEscape(url)}">Leer noticia completa en Gamarra TV</a></p>`;
      return `<item>\n<title>${xmlEscape(title)}</title>\n<link>${xmlEscape(url)}</link>\n<guid isPermaLink="true">${xmlEscape(url)}</guid>\n<pubDate>${pubDate}</pubDate>\n<description>${cdata(description)}</description>\n<content:encoded>${cdata(body)}</content:encoded>\n${category}\n${enclosure}\n</item>`;
    }).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n<title>${xmlEscape(SITE_NAME)} | Todas las noticias</title>\n<link>${SITE_URL}/</link>\n<atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />\n<description>Feed general con todas las noticias publicadas en Gamarra TV, de todas las categorías.</description>\n<language>es-CO</language>\n<lastBuildDate>${now}</lastBuildDate>\n<image><url>https://i.ibb.co/gGgdZ6x/Chat-GPT-Image-14-may-2026-18-57-48.png</url><title>${xmlEscape(SITE_NAME)}</title><link>${SITE_URL}/</link></image>\n${items}\n</channel>\n</rss>`;

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=600');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.end(req.method === 'HEAD' ? undefined : xml);
  } catch (error) {
    console.error('RSS Gamarra TV error:', error);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.end('No fue posible generar el RSS de Gamarra TV.');
  }
};
