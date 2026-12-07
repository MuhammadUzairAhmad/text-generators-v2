import {
  createXmlResponse,
  getSitemapIndexEntries,
  renderSitemapIndexXml,
} from "@/lib/sitemaps";

/** Main `/sitemap.xml`: `<sitemapindex>` linking to `/sitemap/main.xml` and `/sitemap/{nl,es,zh,fr,ru,ar}.xml`. */
export async function GET(request: Request) {
  const entries = getSitemapIndexEntries(request);
  return createXmlResponse(renderSitemapIndexXml(entries));
}
