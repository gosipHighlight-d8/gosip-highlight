
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Article = {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  description: string | null;
  image_url: string | null;
  author: string | null;
  created_at: string;
};

export default function ArticlePage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function loadArticles() {
      const { data, error } = await supabase
        .from("articles")
        .select(
          "id, title, slug, category, description, image_url, author, created_at"
        )
        .eq("status", "published")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Articles loading error:", error.message);
        setErrorMessage("Could not load articles. Please try again.");
      } else {
        setArticles(data || []);
      }

      setLoading(false);
    }

    loadArticles();
  }, []);

  const filteredArticles = articles.filter((article) =>
    `${article.title} ${article.category || ""} ${article.description || ""}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase().trim())
  );

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      {/* ANNOUNCEMENT BAR */}
      <div className="bg-[#f5d000] px-4 py-2 text-center text-[10px] font-black tracking-[0.2em] text-black sm:text-xs">
        GOSIP HIGHLIGHT — YOUR DAILY DOSE OF BASKETBALL
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090909]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5">
          <Link href="/" className="text-xl font-black tracking-tighter sm:text-2xl">
            GOSIP<span className="text-[#f5d000]">HIGHLIGHT</span>
          </Link>

          <nav className="flex gap-5 text-xs font-black sm:gap-8">
            <Link href="/" className="text-gray-300 hover:text-[#f5d000]">HOME</Link>
            <Link href="/nba" className="text-gray-300 hover:text-[#f5d000]">NBA</Link>
            <Link href="/wnba" className="text-gray-300 hover:text-[#f5d000]">WNBA</Link>
          </nav>
        </div>
      </header>

      {/* PAGE INTRO */}
      <section className="border-b border-white/10 bg-[#111111]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:py-28">
          <p className="mb-4 text-xs font-black tracking-[0.3em] text-[#f5d000]">
            GOSIP HIGHLIGHT MEDIA
          </p>

          <h1 className="text-5xl font-black sm:text-7xl">
            ALL <span className="text-[#f5d000]">STORIES.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Explore the latest NBA and WNBA news, player stories,
            unforgettable performances and everything happening in basketball.
          </p>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-[10px] font-black tracking-[0.3em] text-[#f5d000]">
              THE LATEST
            </p>
            <h2 className="text-3xl font-black sm:text-4xl">
              LATEST STORIES
            </h2>
          </div>

          <p className="text-xs text-gray-500">
            {filteredArticles.length} matching{" "}
            {filteredArticles.length === 1 ? "story" : "stories"}
          </p>
        </div>

        {/* SEARCH BOX */}
        <div className="mb-8">
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search players, teams and stories..."
            className="w-full rounded-xl border border-white/10 bg-[#141414] px-5 py-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-[#f5d000]"
          />
        </div>

        {loading ? (
          <p className="py-20 text-center text-gray-400">
            Loading stories...
          </p>
        ) : errorMessage ? (
          <p className="py-20 text-center text-red-400">
            {errorMessage}
          </p>
        ) : filteredArticles.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#111111] px-6 py-20 text-center">
            <h3 className="text-2xl font-black">
              NO MATCHING STORIES.
            </h3>
            <p className="mt-3 text-sm text-gray-400">
              Try searching for another player, team or headline.
            </p>
            <button
              onClick={() => setSearchTerm("")}
              className="mt-7 rounded-full bg-[#f5d000] px-7 py-4 text-xs font-black text-black"
            >
              CLEAR SEARCH
            </button>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <Link
                key={article.id}
                href={`/articles/${article.slug}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition hover:-translate-y-1 hover:border-[#f5d000]/60"
              >
                <div className="relative h-56 overflow-hidden bg-[#1b1b1b]">
                  {article.image_url ? (
                    <img
                      src={article.image_url}
                      alt={article.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-5xl font-black text-[#f5d000]">
                      GH
                    </div>
                  )}

                  <span className="absolute left-4 top-4 rounded-full bg-[#f5d000] px-3 py-2 text-[9px] font-black text-black">
                    {article.category || "BASKETBALL"}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-black leading-snug transition group-hover:text-[#f5d000]">
                    {article.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-400">
                    {article.description ||
                      "Read the latest basketball story from Gosip Highlight."}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-3 text-[10px] text-gray-500">
                    <span>{article.author || "Gosip Highlight"}</span>
                    <span>
                      {new Date(article.created_at).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        }
                      )}
                    </span>
                  </div>

                  <span className="mt-5 inline-block">
  <span className="text-[10px] font-black tracking-widest text-[#f5d000]">
    READ THE FULL STORY →
  </span>
</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-black">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-10 text-center sm:flex-row">
          <Link href="/" className="text-lg font-black">
            GOSIP<span className="text-[#f5d000]">HIGHLIGHT</span>
          </Link>

          <p className="text-xs text-gray-500">
            © 2026 GOSIP HIGHLIGHT. ALL RIGHTS RESERVED.
          </p>

          <div className="flex gap-5 text-xs font-bold text-gray-400">
            <Link href="/nba">NBA</Link>
            <Link href="/wnba">WNBA</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
