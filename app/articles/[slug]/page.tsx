
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Article = {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  description: string | null;
  image_url: string | null;
  author: string | null;
  content: string | null;
  created_at: string;
};

export default function ArticlePage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadArticle() {
      setLoading(true);
      setError(false);

      const { data, error } = await supabase
        .from("articles")
        .select(
          "id, title, slug, category, description, image_url, author, content, created_at"
        )
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();

      if (error) {
        console.error("Article loading error:", error.message);
        setError(true);
      } else {
        setArticle(data as Article | null);
      }

      setLoading(false);
    }

    if (slug) {
      loadArticle();
    }
  }, [slug]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#090909] text-white">
        <p className="text-sm text-gray-400">Loading article...</p>
      </main>
    );
  }

  if (error || !article) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#090909] px-5 text-center text-white">
        <h1 className="text-4xl font-black">STORY NOT FOUND</h1>
        <p className="mt-4 text-gray-400">
          This article may have been removed or is not published.
        </p>
        <Link
          href="/articles"
          className="mt-8 rounded-full bg-[#f5d000] px-7 py-3 text-xs font-black text-black"
        >
          BACK TO ALL STORIES
        </Link>
      </main>
    );
  }

  const paragraphs =
    typeof article.content === "string"
      ? article.content
          .split(/\n+/)
          .map((paragraph) => paragraph.trim())
          .filter(Boolean)
      : [];

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <div className="bg-[#f5d000] px-4 py-2 text-center text-[10px] font-black tracking-[0.2em] text-black sm:text-xs">
        GOSIP HIGHLIGHT — YOUR DAILY DOSE OF BASKETBALL
      </div>

      <header className="border-b border-white/10 bg-[#090909]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-xl font-black tracking-tighter">
            GOSIP<span className="text-[#f5d000]">HIGHLIGHT</span>
          </Link>

          <Link
            href="/articles"
            className="text-xs font-black text-[#f5d000] hover:text-white"
          >
            ALL STORIES
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
        <Link
          href="/articles"
          className="text-xs font-bold text-[#f5d000] hover:text-white"
        >
          ← BACK TO ARTICLES
        </Link>

        <div className="mt-8">
          <span className="rounded-full bg-[#f5d000] px-4 py-2 text-[10px] font-black text-black">
            {article.category || "BASKETBALL"}
          </span>

          <h1 className="mt-7 text-4xl font-black leading-tight sm:text-6xl">
            {article.title}
          </h1>

          {article.description && (
            <p className="mt-6 text-lg leading-8 text-gray-400">
              {article.description}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-4 text-xs text-gray-500">
            {article.author && <span>By {article.author}</span>}
            <span>
              {new Date(article.created_at).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        {article.image_url && (
          <div className="mt-10 overflow-hidden rounded-2xl">
            <img
              src={article.image_url}
              alt={article.title}
              className="max-h-[550px] w-full object-cover"
            />
          </div>
        )}

        <div className="mt-12 space-y-6 text-base leading-8 text-gray-300 sm:text-lg">
          {paragraphs.length > 0 ? (
            paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))
          ) : (
            <p>This article has no content yet.</p>
          )}
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <Link
            href="/articles"
            className="inline-block rounded-full bg-[#f5d000] px-8 py-4 text-xs font-black text-black transition hover:bg-white"
          >
            READ MORE STORIES
          </Link>
        </div>
      </article>

      <footer className="border-t border-white/10 bg-black px-5 py-10 text-center">
        <p className="text-xs text-gray-500">
          © 2026 Gosip Highlight. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
