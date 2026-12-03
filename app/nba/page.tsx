
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Story = {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  tag: string;
  link: string;
};

export default function NBAPage() {
  const [nbaStories, setNbaStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNBAStories() {
      const { data, error } = await supabase
        .from("articles")
        .select("id, title, category, description, image_url, slug")
        .eq("status", "published")
        .eq("category", "NBA")
        .order("created_at", { ascending: false })
        .limit(12);

      if (error) {
        console.error("NBA articles error:", error.message);
      } else {
        setNbaStories(
          (data || []).map((article) => ({
            id: article.id,
            category: article.category || "NBA",
            title: article.title,
            description: article.description || "",
            image:
              article.image_url ||
              "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1000",
            tag: "NBA NEWS",
            link: `/articles/${article.slug}`,
          }))
        );
      }

      setLoading(false);
    }

    loadNBAStories();
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090909]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5">
          <Link href="/" className="text-xl font-black tracking-tighter sm:text-2xl">
            GOSIP<span className="text-[#f5d000]">HIGHLIGHT</span>
          </Link>

          <nav className="flex items-center gap-4 text-[10px] font-bold tracking-wider text-gray-300 sm:gap-7 sm:text-xs">
            <Link href="/" className="transition hover:text-[#f5d000]">HOME</Link>
            <Link href="/nba" className="text-[#f5d000]">NBA</Link>
            <Link href="/wnba" className="transition hover:text-[#f5d000]">WNBA</Link>
          </nav>
        </div>
      </header>

      {/* NBA HERO */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#f5d000]/30 bg-[#f5d000]/10 px-4 py-2">
          <span className="h-2 w-2 rounded-full bg-[#f5d000]"></span>
          <span className="text-[10px] font-black tracking-widest text-[#f5d000]">
            THE NATIONAL BASKETBALL ASSOCIATION
          </span>
        </div>

        <h1 className="mt-7 text-7xl font-black tracking-tight sm:text-9xl">
          NBA<span className="text-[#f5d000]">.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-8 text-gray-400 sm:text-lg">
          Breaking NBA news, superstar performances, player profiles,
          basketball history and the biggest stories from around the league.
        </p>

        <a
          href="#latest"
          className="mt-8 inline-flex rounded-full bg-[#f5d000] px-7 py-4 text-xs font-black text-black transition hover:scale-105 hover:bg-white"
        >
          EXPLORE NBA STORIES →
        </a>
      </section>

      {/* FEATURED BANNER */}
      <section className="mx-auto max-w-7xl px-5 pb-16">
        <div className="group relative min-h-[360px] overflow-hidden rounded-[30px] border border-white/10 bg-[#151515] sm:min-h-[460px]">
          <img
            src="https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=1400"
            alt="Basketball game"
            className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>

          <div className="relative max-w-2xl px-7 py-20 sm:px-14 sm:py-28">
            <span className="rounded-full bg-[#f5d000] px-4 py-2 text-[10px] font-black tracking-widest text-black">
              GOSIP HIGHLIGHT NBA
            </span>

            <h2 className="mt-7 text-4xl font-black leading-tight sm:text-6xl">
              EVERY GAME
              <br />
              HAS A STORY.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-300">
              From historic performances to the next generation of
              superstars, follow the stories shaping the NBA.
            </p>

            <a
              href="#latest"
              className="mt-8 inline-flex rounded-full bg-[#f5d000] px-7 py-4 text-xs font-black text-black transition hover:bg-white"
            >
              READ THE LATEST →
            </a>
          </div>
        </div>
      </section>

      {/* LATEST NBA STORIES */}
      <section id="latest" className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-10">
          <p className="mb-3 text-[10px] font-black tracking-[0.25em] text-[#f5d000]">
            WHAT'S HAPPENING
          </p>

          <h2 className="text-3xl font-black sm:text-5xl">
            LATEST NBA STORIES<span className="text-[#f5d000]">.</span>
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            The players, performances and moments everyone is talking about.
          </p>
        </div>

        {loading ? (
          <p className="py-12 text-center text-gray-400">
            Loading NBA stories...
          </p>
        ) : nbaStories.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#121212] px-6 py-16 text-center">
            <h3 className="text-2xl font-black">NO NBA STORIES YET</h3>
            <p className="mt-3 text-gray-400">
              Published NBA articles will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {nbaStories.map((story) => (
              <article
                key={story.id}
                className="group overflow-hidden rounded-[24px] border border-white/10 bg-[#121212] transition duration-300 hover:-translate-y-2 hover:border-[#f5d000]/50"
              >
                <Link href={story.link} className="block">
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

                    <span className="absolute left-5 top-5 rounded-full bg-[#f5d000] px-4 py-2 text-[9px] font-black text-black">
                      {story.tag}
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="mb-3 text-[10px] font-black tracking-widest text-[#f5d000]">
                      {story.category}
                    </p>

                    <h3 className="text-xl font-black leading-snug transition group-hover:text-[#f5d000]">
                      {story.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-400">
                      {story.description}
                    </p>

                    <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                      <span className="text-[10px] font-black tracking-widest text-[#f5d000]">
                        READ FULL STORY
                      </span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition group-hover:border-[#f5d000] group-hover:bg-[#f5d000] group-hover:text-black">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* WNBA PROMOTION */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="flex flex-col justify-between gap-7 rounded-[30px] border border-white/10 bg-[#141414] p-8 sm:flex-row sm:items-center sm:p-12">
          <div>
            <p className="text-[10px] font-black tracking-[0.2em] text-[#f5d000]">
              ALSO COVERING WOMEN'S BASKETBALL
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              EXPLORE THE WNBA.
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-gray-400">
              Discover the stars, teams and stories changing women's basketball.
            </p>
          </div>

          <Link
            href="/wnba"
            className="inline-flex shrink-0 rounded-full bg-[#f5d000] px-7 py-4 text-xs font-black text-black transition hover:bg-white"
          >
            VISIT WNBA →
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-12 border-t border-white/10 bg-black">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-5 py-10 sm:flex-row sm:items-center">
          <div>
            <Link href="/" className="text-xl font-black">
              GOSIP<span className="text-[#f5d000]">HIGHLIGHT</span>
            </Link>

            <p className="mt-2 text-xs text-gray-500">
              NBA. WNBA. Basketball.
            </p>
          </div>

          <p className="text-xs text-gray-600">
            © 2026 Gosip Highlight. All rights reserved.
          </p>
        </div>
      </footer>

    </main>
  );
}
