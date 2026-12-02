import {
  STATIC_SITEMAP_FILENAME,
  buildStaticSitemapEntries,
  createXmlResponse,
  renderUrlSetXml,
} from "@/lib/sitemaps";

export async function GET(
  _request: Request,
  context: { params: Promise<{ file: string }> },
) {
  const { file } = await context.params;

  if (file === STATIC_SITEMAP_FILENAME) {
    const entries = buildStaticSitemapEntries();
    return createXmlResponse(renderUrlSetXml(entries));
  }

  return new Response("Not Found", { status: 404 });
}
