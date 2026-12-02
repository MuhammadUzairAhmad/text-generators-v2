import {
  createXmlResponse,
  getChildSitemapUrls,
  renderSitemapIndexXml,
} from "@/lib/sitemaps";

export async function GET() {
  const xml = renderSitemapIndexXml(getChildSitemapUrls());
  return createXmlResponse(xml);
}
