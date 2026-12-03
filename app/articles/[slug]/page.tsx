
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
  created_at: string;
};

export default function Home() {
  const [stories, setStories] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStories() {
      const { data, error } = await supabase
        .from("articles")
        .select("id, title, slug, category, description, image_url, created_at")
        .eq("status", "published")
        .order("created_at", { ascending: false })
        .limit(9);

      if (error) {
        console.error("Homepage articles error:", error.message);
      } else {
        setStories(data || []);
      }

      setLoading(false);
    }

    loadStories();
  }, []);

  const nbaStories = stories.filter(
    (story) => story.category?.toUpperCase() === "NBA"
  );

  const wnbaStories = stories.filter(
    (story) => story.category?.toUpperCase() === "WNBA"
  );

  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">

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

          <nav className="flex items-center gap-5 text-xs font-black sm:gap-8">
            <Link href="/" className="text-[#f5d000]">HOME</Link>
            <Link href="/nba" className="text-gray-300 transition hover:text-[#f5d000]">NBA</Link>
            <Link href="/wnba" className="text-gray-300 transition hover:text-[#f5d000]">WNBA</Link>
            <Link href="/articles" className="hidden text-gray-300 transition hover:text-[#f5d000] sm:block">ALL STORIES</Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:py-36">
          <p className="mb-5 text-xs font-black tracking-[0.3em] text-[#f5d000]">
            THE GAME NEVER STOPS
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            THE STORIES
            <br />
            <span className="text-[#f5d000]">BEHIND THE GAME.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            Your home for the biggest NBA and WNBA stories, unforgettable
            performances, rising stars and everything changing basketball.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/nba" className="rounded-full bg-[#f5d000] px-8 py-4 text-xs font-black text-black transition hover:bg-white">
              EXPLORE NBA
            </Link>
            <Link href="/wnba" className="rounded-full border border-white/20 px-8 py-4 text-xs font-black transition hover:border-[#f5d000] hover:text-[#f5d000]">
              EXPLORE WNBA
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORY STRIP */}
      <section className="border-b border-white/10 bg-[#111111]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-6">
          <span className="text-xs font-black tracking-widest text-[#f5d000]">COVERING THE GAME</span>
          <div className="flex flex-wrap gap-6 text-xs font-bold text-gray-400">
            <span>NBA NEWS</span>
            <span>WNBA NEWS</span>
            <span>PLAYER STORIES</span>
            <span>BIG MOMENTS</span>
          </div>
        </div>
      </section>

      {/* LATEST STORIES */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-[10px] font-black tracking-[0.3em] text-[#f5d000]">
              WHAT'S HAPPENING
            </p>
            <h2 className="text-3xl font-black sm:text-5xl">LATEST STORIES</h2>
          </div>

          <Link href="/articles" className="text-xs font-black text-[#f5d000] hover:text-white">
            VIEW ALL STORIES →
          </Link>
        </div>

        {loading ? (
          <p className="py-16 text-center text-sm text-gray-400">
            Loading the latest stories...
          </p>
        ) : stories.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#111111] px-6 py-16 text-center">
            <h3 className="text-2xl font-black">THE COURT IS WAITING.</h3>
            <p className="mt-3 text-sm text-gray-400">
              Published stories will appear here as soon as you add them.
            </p>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <Link
                key={story.id}
                href={`/articles/${story.slug}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition hover:-translate-y-1 hover:border-[#f5d000]/60"
              >
                <div className="relative h-56 overflow-hidden bg-[#1b1b1b]">
                  {story.image_url ? (
                    <img
                      src={story.image_url}
                      alt={story.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-5xl font-black text-[#f5d000]">
                      GH
                    </div>
                  )}

                  <span className="absolute left-4 top-4 rounded-full bg-[#f5d000] px-3 py-2 text-[9px] font-black text-black">
                    {story.category || "BASKETBALL"}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-black leading-snug transition group-hover:text-[#f5d000]">
                    {story.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-400">
                    {story.description || "Read the latest basketball story from Gosip Highlight."}
                  </p>

                  <p className="mt-6 text-[10px] font-black tracking-widest text-[#f5d000]">
                    READ FULL STORY →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* NBA AND WNBA SECTIONS */}
      <section className="border-y border-white/10 bg-[#111111]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-16 md:grid-cols-2">

          <Link href="/nba" className="group rounded-3xl border border-white/10 bg-[#090909] p-9 transition hover:border-[#f5d000]/60 sm:p-12">
            <p className="text-xs font-black tracking-widest text-[#f5d000]">MEN'S BASKETBALL</p>
            <h2 className="mt-5 text-4xl font-black sm:text-5xl">NBA</h2>
            <p className="mt-4 text-sm leading-7 text-gray-400">
              Superstars, rivalries, record-breaking performances and the biggest
              stories from around the league.
            </p>
            <p className="mt-8 text-xs font-black text-[#f5d000]">EXPLORE NBA →</p>
            <p className="mt-5 text-xs text-gray-500">
              {nbaStories.length} published NBA {nbaStories.length === 1 ? "story" : "stories"} on the homepage
            </p>
          </Link>

          <Link href="/wnba" className="group rounded-3xl border border-white/10 bg-[#090909] p-9 transition hover:border-[#f5d000]/60 sm:p-12">
            <p className="text-xs font-black tracking-widest text-[#f5d000]">WOMEN'S BASKETBALL</p>
            <h2 className="mt-5 text-4xl font-black sm:text-5xl">WNBA</h2>
            <p className="mt-4 text-sm leading-7 text-gray-400">
              The stars, rising talent, game-changing moments and developments
              shaping women's basketball.
            </p>
            <p className="mt-8 text-xs font-black text-[#f5d000]">EXPLORE WNBA →</p>
            <p className="mt-5 text-xs text-gray-500">
              {wnbaStories.length} published WNBA {wnbaStories.length === 1 ? "story" : "stories"} on the homepage
            </p>
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-12 text-center sm:flex-row sm:text-left">
          <Link href="/" className="text-lg font-black">
            GOSIP<span className="text-[#f5d000]">HIGHLIGHT</span>
          </Link>

          <p className="text-xs text-gray-500">
            © 2026 Gosip Highlight. All rights reserved.
          </p>

          <div className="flex gap-5 text-xs font-bold text-gray-400">
            <Link href="/nba" className="hover:text-[#f5d000]">NBA</Link>
            <Link href="/wnba" className="hover:text-[#f5d000]">WNBA</Link>
            <Link href="/articles" className="hover:text-[#f5d000]">ARTICLES</Link>
          </div>
        </div>
      </footer>

    </main>
  );
}
