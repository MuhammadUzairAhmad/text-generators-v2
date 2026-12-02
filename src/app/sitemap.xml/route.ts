import {
  buildStaticSitemapEntries,
  createXmlResponse,
  renderUrlSetXml,
} from "@/lib/sitemaps";

export async function GET(request: Request) {
  const entries = buildStaticSitemapEntries(request);
  return createXmlResponse(renderUrlSetXml(entries));
}
