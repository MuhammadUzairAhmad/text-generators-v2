import {
  buildLocaleSitemapEntries,
  createXmlResponse,
  parseSitemapLocale,
  renderUrlSetXml,
} from "@/lib/sitemaps";

/** Child XML sitemaps: `/sitemap/main.xml` (root English) and `/sitemap/{nl,es,zh,fr,ru,ar}.xml`. */
export async function GET(
  request: Request,
  context: { params: Promise<{ file: string }> },
) {
  const { file } = await context.params;
  const locale = parseSitemapLocale(file);

  if (!locale) {
    return new Response("Not Found", { status: 404 });
  }

  const entries = buildLocaleSitemapEntries(locale, request);
  return createXmlResponse(renderUrlSetXml(entries));
}
