
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Story = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tag: string;
  link: string;
};

export default function Home() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStories() {
      const { data, error } = await supabase
        .from("articles")
        .select("id, title, category, description, image_url, slug")
        .eq("status", "published")
        .order("created_at", { ascending: false })
        .limit(6);

      if (error) {
        console.error("Homepage articles error:", error.message);
      } else {
        setStories(
          (data || []).map((article) => ({
            id: article.id,
            title: article.title,
            category: article.category || "BASKETBALL",
            description: article.description || "",
            image:
              article.image_url ||
              "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1000",
            tag: `${article.category || "BASKETBALL"} NEWS`,
            link: `/articles/${article.slug}`,
          }))
        );
      }

      setLoading(false);
    }

    loadStories();
  }, []);

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-2xl font-black tracking-tight">
            GOSIP <span className="text-yellow-400">HIGHLIGHT</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-bold md:flex">
            <Link href="/" className="text-yellow-400">HOME</Link>
            <Link href="/nba" className="transition hover:text-yellow-400">NBA</Link>
            <Link href="/wnba" className="transition hover:text-yellow-400">WNBA</Link>
            <Link href="/articles" className="transition hover:text-yellow-400">ALL STORIES</Link>
          </nav>

          <Link
            href="/articles"
            className="rounded-full bg-yellow-400 px-5 py-2.5 text-xs font-black text-black transition hover:bg-yellow-300"
          >
            LATEST NEWS
          </Link>
        </div>

        <div className="flex justify-center gap-8 border-t border-white/10 px-4 py-3 text-xs font-bold md:hidden">
          <Link href="/" className="text-yellow-400">HOME</Link>
          <Link href="/nba">NBA</Link>
          <Link href="/wnba">WNBA</Link>
          <Link href="/articles">ALL STORIES</Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(234,179,8,0.16),transparent_35%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-yellow-400/40 bg-yellow-400/10 px-4 py-2 text-xs font-black tracking-widest text-yellow-400">
              THE HOME OF BASKETBALL STORIES
            </div>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
              THE GAME.
              <br />
              THE STARS.
              <br />
              <span className="text-yellow-400">THE STORIES.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
              Your destination for the biggest NBA and WNBA stories.
              Discover the players, performances and moments changing
              basketball.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/nba"
                className="rounded-full bg-yellow-400 px-7 py-4 text-sm font-black text-black transition hover:bg-yellow-300"
              >
                EXPLORE NBA
              </Link>

              <Link
                href="/wnba"
                className="rounded-full border border-white/20 px-7 py-4 text-sm font-black transition hover:border-yellow-400 hover:text-yellow-400"
              >
                EXPLORE WNBA
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-yellow-400/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200"
                alt="Basketball game"
                className="h-[350px] w-full object-cover md:h-[480px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-7">
                <p className="mb-2 text-xs font-black tracking-widest text-yellow-400">
                  NBA • WNBA • BASKETBALL
                </p>
                <h2 className="max-w-md text-3xl font-black md:text-4xl">
                  EVERY GAME HAS A STORY.
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY STRIP */}
      <section className="border-b border-white/10 bg-[#101010]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 px-5 py-6 md:justify-between">
          <p className="text-xs font-black tracking-widest text-gray-500">
            EXPLORE BASKETBALL
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="/nba" className="rounded-full border border-white/10 px-5 py-2 text-sm font-bold transition hover:border-yellow-400 hover:text-yellow-400">
              NBA
            </Link>
            <Link href="/wnba" className="rounded-full border border-white/10 px-5 py-2 text-sm font-bold transition hover:border-yellow-400 hover:text-yellow-400">
              WNBA
            </Link>
            <Link href="/articles" className="rounded-full border border-white/10 px-5 py-2 text-sm font-bold transition hover:border-yellow-400 hover:text-yellow-400">
              ALL STORIES
            </Link>
          </div>
        </div>
      </section>

      {/* LATEST STORIES */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-xs font-black tracking-[0.25em] text-yellow-400">
              WHAT'S HAPPENING
            </p>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">
              LATEST <span className="text-yellow-400">STORIES</span>
            </h2>
            <p className="mt-3 text-gray-400">
              The latest basketball articles from Gosip Highlight.
            </p>
          </div>

          <Link
            href="/articles"
            className="text-sm font-black text-yellow-400 transition hover:text-yellow-300"
          >
            VIEW ALL STORIES →
          </Link>
        </div>

        {loading ? (
          <p className="py-12 text-center text-gray-400">
            Loading latest stories...
          </p>
        ) : stories.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#111] px-6 py-16 text-center">
            <h3 className="text-2xl font-black">NO STORIES YET</h3>
            <p className="mt-3 text-gray-400">
              Published articles will appear here. Add and publish your first
              article from the admin dashboard.
            </p>
            <Link
              href="/admin"
              className="mt-7 inline-block rounded-full bg-yellow-400 px-6 py-3 text-sm font-black text-black transition hover:bg-yellow-300"
            >
              OPEN ADMIN DASHBOARD
            </Link>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <Link
                key={story.id}
                href={story.link}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#111] transition duration-300 hover:-translate-y-2 hover:border-yellow-400/60"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-yellow-400 px-4 py-2 text-[10px] font-black text-black">
                    {story.tag}
                  </div>
                </div>

                <div className="p-6">
                  <p className="mb-3 text-xs font-black tracking-widest text-yellow-400">
                    {story.category}
                  </p>
                  <h3 className="text-xl font-black leading-snug transition group-hover:text-yellow-400">
                    {story.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-7 text-gray-400">
                    {story.description}
                  </p>
                  <p className="mt-6 text-xs font-black tracking-widest text-white">
                    READ STORY <span className="text-yellow-400">→</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* NBA AND WNBA FEATURE PANELS */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-20 md:grid-cols-2">
        <Link
          href="/nba"
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:border-yellow-400/60 md:p-12"
        >
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-yellow-400/10 blur-3xl transition group-hover:bg-yellow-400/20" />
          <p className="relative text-xs font-black tracking-[0.25em] text-yellow-400">THE ASSOCIATION</p>
          <h2 className="relative mt-5 text-4xl font-black md:text-5xl">NBA</h2>
          <p className="relative mt-4 max-w-sm leading-7 text-gray-400">
            Breaking stories, superstar performances, trades and everything
            happening across the NBA.
          </p>
          <p className="relative mt-8 text-sm font-black text-yellow-400">EXPLORE NBA →</p>
        </Link>

        <Link
          href="/wnba"
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:border-yellow-400/60 md:p-12"
        >
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-yellow-400/10 blur-3xl transition group-hover:bg-yellow-400/20" />
          <p className="relative text-xs font-black tracking-[0.25em] text-yellow-400">WOMEN'S BASKETBALL</p>
          <h2 className="relative mt-5 text-4xl font-black md:text-5xl">WNBA</h2>
          <p className="relative mt-4 max-w-sm leading-7 text-gray-400">
            Discover the players, teams, big decisions and stories shaping
            women's basketball.
          </p>
          <p className="relative mt-8 text-sm font-black text-yellow-400">EXPLORE WNBA →</p>
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#050505]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-10 md:flex-row md:items-center">
          <div>
            <Link href="/" className="text-xl font-black">
              GOSIP <span className="text-yellow-400">HIGHLIGHT</span>
            </Link>
            <p className="mt-2 text-sm text-gray-500">
              The stories behind the game.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-bold text-gray-400">
            <Link href="/" className="hover:text-yellow-400">Home</Link>
            <Link href="/nba" className="hover:text-yellow-400">NBA</Link>
            <Link href="/wnba" className="hover:text-yellow-400">WNBA</Link>
            <Link href="/articles" className="hover:text-yellow-400">Articles</Link>
          </div>

          <p className="text-xs text-gray-600">
            © 2026 Gosip Highlight. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
