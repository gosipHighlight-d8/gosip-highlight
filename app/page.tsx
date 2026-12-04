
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
  link: string;
};

export default function Home() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    async function loadStories() {
      try {
        setLoading(true);
        setLoadError("");

        const { data, error } = await supabase
          .from("articles")
          .select("id, title, category, description, image_url, slug")
          .eq("status", "published")
          .order("created_at", { ascending: false })
          .limit(12);

        if (error) {
          console.error("Homepage articles error:", error);
          setLoadError(error.message);
          return;
        }

        setStories(
          (data || []).map((article) => ({
            id: article.id,
            title: article.title,
            category: article.category || "BASKETBALL",
            description: article.description || "",
            image:
              article.image_url ||
              "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200",
            link: `/articles/${article.slug}`,
          }))
        );
      } catch (error) {
        console.error("Homepage loading error:", error);
        setLoadError("Unable to load articles. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadStories();
  }, []);

  const featured = stories[0];
  const latest = stories.slice(1, 7);

  const nbaStories = stories.filter(
    (story) => story.category.toUpperCase() === "NBA"
  );

  const wnbaStories = stories.filter(
    (story) => story.category.toUpperCase() === "WNBA"
  );

  function StoryCard({ story }: { story: Story }) {
    return (
      <Link
        href={story.link}
        className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111] transition duration-300 hover:-translate-y-1 hover:border-yellow-400/60"
      >
        <div className="relative overflow-hidden">
          <img
            src={story.image}
            alt={story.title}
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <span className="absolute left-4 top-4 rounded-full bg-yellow-400 px-3 py-2 text-[10px] font-black text-black">
            {story.category}
          </span>
        </div>

        <div className="p-5">
          <h3 className="text-lg font-black leading-snug transition group-hover:text-yellow-400">
            {story.title}
          </h3>

          <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-400">
            {story.description}
          </p>

          <p className="mt-5 text-xs font-black tracking-widest text-yellow-400">
            READ FULL STORY →
          </p>
        </div>
      </Link>
    );
  }

  return (
    <main className="min-h-screen bg-[#080808] text-white">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-xl font-black md:text-2xl">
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
            className="rounded-full bg-yellow-400 px-4 py-3 text-xs font-black text-black transition hover:bg-yellow-300 md:px-5"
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

      {/* ANNOUNCEMENT BAR */}
      <div className="bg-yellow-400 px-4 py-3 text-center text-[10px] font-black tracking-[0.2em] text-black md:text-xs">
        YOUR DAILY DOSE OF NBA & WNBA BASKETBALL
      </div>

      {/* ARTICLE LOADING ERROR */}
      {loadError && (
        <div className="mx-auto max-w-7xl px-5 py-5">
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-sm text-red-300">
            <strong>Article loading error:</strong> {loadError}
          </div>
        </div>
      )}

      {/* HERO INTRODUCTION */}
      <section className="border-b border-white/10 bg-[#0b0b0b]">
        <div className="mx-auto max-w-7xl px-5 py-14 md:py-20">
          <p className="mb-5 text-xs font-black tracking-[0.3em] text-yellow-400">
            THE HOME OF BASKETBALL STORIES
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
            THE GAME.
            <br />
            THE STARS.
            <br />
            <span className="text-yellow-400">THE STORIES.</span>
          </h1>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-6">
            <p className="max-w-xl text-sm leading-7 text-gray-400 md:text-base">
              Your destination for the biggest NBA and WNBA stories.
              Discover the players, performances and moments changing
              basketball.
            </p>

            <div className="flex gap-3">
              <Link
                href="/nba"
                className="rounded-full bg-yellow-400 px-5 py-3 text-xs font-black text-black transition hover:bg-yellow-300"
              >
                EXPLORE NBA
              </Link>

              <Link
                href="/wnba"
                className="rounded-full border border-white/20 px-5 py-3 text-xs font-black transition hover:border-yellow-400 hover:text-yellow-400"
              >
                EXPLORE WNBA
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED STORY */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        <div className="mb-7 flex items-center gap-3">
          <div className="h-7 w-1.5 bg-yellow-400" />
          <h2 className="text-sm font-black tracking-[0.2em]">
            TOP STORY
          </h2>
          <span className="rounded-full bg-yellow-400/10 px-3 py-1 text-[10px] font-black text-yellow-400">
            LATEST PUBLISHED
          </span>
        </div>

        {loading ? (
          <div className="rounded-3xl border border-white/10 bg-[#111] py-24 text-center text-gray-400">
            Loading featured story...
          </div>
        ) : featured ? (
          <Link
            href={featured.link}
            className="group relative grid overflow-hidden rounded-3xl border border-white/10 bg-[#111] transition hover:border-yellow-400/60 md:grid-cols-2"
          >
            <div className="relative min-h-[280px] overflow-hidden md:min-h-[440px]">
              <img
                src={featured.image}
                alt={featured.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:bg-gradient-to-r" />
            </div>

            <div className="flex flex-col justify-center p-7 md:p-12">
              <p className="mb-5 text-xs font-black tracking-[0.2em] text-yellow-400">
                {featured.category} • FEATURED STORY
              </p>

              <h2 className="text-3xl font-black leading-tight md:text-5xl">
                {featured.title}
              </h2>

              <p className="mt-5 line-clamp-4 text-sm leading-7 text-gray-400 md:text-base">
                {featured.description}
              </p>

              <span className="mt-8 inline-flex items-center gap-3 text-sm font-black text-yellow-400">
                READ THE FULL STORY <span>→</span>
              </span>
            </div>
          </Link>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-[#111] px-6 py-16 text-center">
            <h3 className="text-2xl font-black">NO FEATURED STORY YET</h3>
            <p className="mt-3 text-gray-400">
              Publish an article from your admin dashboard to feature it here.
            </p>
          </div>
        )}
      </section>

      {/* LATEST STORIES */}
      <section className="mx-auto max-w-7xl px-5 pb-16">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-xs font-black tracking-[0.25em] text-yellow-400">
              WHAT'S HAPPENING
            </p>
            <h2 className="text-3xl font-black md:text-5xl">
              LATEST <span className="text-yellow-400">STORIES</span>
            </h2>
          </div>

          <Link
            href="/articles"
            className="text-xs font-black text-yellow-400 transition hover:text-yellow-300"
          >
            VIEW ALL STORIES →
          </Link>
        </div>

        {loading ? (
          <p className="py-10 text-center text-gray-400">Loading stories...</p>
        ) : latest.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-white/10 bg-[#111] p-10 text-center text-gray-400">
            More stories will appear here when you publish them.
          </p>
        )}
      </section>

      {/* NBA STORIES */}
      <section className="border-y border-white/10 bg-[#101010]">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <div className="mb-9 flex items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-black tracking-[0.25em] text-yellow-400">
                THE ASSOCIATION
              </p>
              <h2 className="text-4xl font-black md:text-5xl">
                NBA <span className="text-yellow-400">NEWS</span>
              </h2>
            </div>

            <Link
              href="/nba"
              className="text-xs font-black text-yellow-400 hover:text-yellow-300"
            >
              ALL NBA NEWS →
            </Link>
          </div>

          {loading ? (
            <p className="py-8 text-gray-400">Loading NBA stories...</p>
          ) : nbaStories.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {nbaStories.slice(0, 3).map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-white/10 bg-[#151515] p-8 text-gray-400">
              NBA stories will appear here when published.
            </p>
          )}
        </div>
      </section>

      {/* WNBA STORIES */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-9 flex items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs font-black tracking-[0.25em] text-yellow-400">
              WOMEN'S BASKETBALL
            </p>
            <h2 className="text-4xl font-black md:text-5xl">
              WNBA <span className="text-yellow-400">NEWS</span>
            </h2>
          </div>

          <Link
            href="/wnba"
            className="text-xs font-black text-yellow-400 hover:text-yellow-300"
          >
            ALL WNBA NEWS →
          </Link>
        </div>

        {loading ? (
          <p className="py-8 text-gray-400">Loading WNBA stories...</p>
        ) : wnbaStories.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {wnbaStories.slice(0, 3).map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-white/10 bg-[#111] p-8 text-gray-400">
            WNBA stories will appear here when published.
          </p>
        )}
      </section>

      {/* EXPLORE BASKETBALL */}
      <section className="border-t border-white/10 bg-[#101010]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-16 md:grid-cols-2">
          <Link
            href="/nba"
            className="group rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:border-yellow-400 md:p-12"
          >
            <p className="text-xs font-black tracking-[0.25em] text-yellow-400">
              THE ASSOCIATION
            </p>
            <h2 className="mt-5 text-5xl font-black">NBA</h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
              Breaking stories, superstar performances, trades and everything
              happening across the NBA.
            </p>
            <p className="mt-8 text-sm font-black text-yellow-400">
              EXPLORE NBA →
            </p>
          </Link>

          <Link
            href="/wnba"
            className="group rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:border-yellow-400 md:p-12"
          >
            <p className="text-xs font-black tracking-[0.25em] text-yellow-400">
              WOMEN'S BASKETBALL
            </p>
            <h2 className="mt-5 text-5xl font-black">WNBA</h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
              Discover the players, teams and big decisions shaping women's
              basketball.
            </p>
            <p className="mt-8 text-sm font-black text-yellow-400">
              EXPLORE WNBA →
            </p>
          </Link>
        </div>
      </section>

      
{/* FOOTER */}
<footer className="border-t border-white/10 bg-[#050505]">
  <div className="mx-auto max-w-7xl px-5 py-10">
    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
      <div>
        <Link href="/" className="text-xl font-black">
          GOSIP <span className="text-yellow-400">HIGHLIGHT</span>
        </Link>
        <p className="mt-2 text-sm text-gray-500">
          Your Daily Dose of NBA & WNBA Basketball.
        </p>
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-4 text-sm font-bold text-gray-400">
        <Link href="/" className="hover:text-yellow-400">Home</Link>
        <Link href="/nba" className="hover:text-yellow-400">NBA</Link>
        <Link href="/wnba" className="hover:text-yellow-400">WNBA</Link>
        <Link href="/articles" className="hover:text-yellow-400">Articles</Link>
        <Link href="/about" className="hover:text-yellow-400">About Us</Link>
        <Link href="/contact" className="hover:text-yellow-400">Contact Us</Link>
        <Link href="/privacy-policy" className="hover:text-yellow-400">Privacy Policy</Link>
      </div>
    </div>

    <div className="mt-8 border-t border-white/10 pt-6 text-center">
      <p className="text-xs text-gray-600">
        © 2026 Gosip Highlight Media. All rights reserved.
      </p>
    </div>
  </div>
</footer>
</main>
);
}
