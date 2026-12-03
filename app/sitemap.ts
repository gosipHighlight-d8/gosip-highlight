
import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase-server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = await createClient();

  const { data: articles } = await supabase
    .from("articles")
    .select("slug, updated_at, created_at")
    .eq("status", "published");

  const baseUrl = "https://gosip-highlight.vercel.app";

  const articleUrls = (articles ?? []).map((article) => ({
    url: `${baseUrl}/articles/${article.slug}`,
    lastModified: article.updated_at || article.created_at,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-03"),
    },
    {
      url: `${baseUrl}/nba`,
    },
    {
      url: `${baseUrl}/wnba`,
    },
    {
      url: `${baseUrl}/articles`,
    },
    ...articleUrls,
  ];
}
