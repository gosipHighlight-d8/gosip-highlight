
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Gosip Highlight Media, an independent digital sports media platform covering NBA and WNBA basketball.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <div className="bg-[#f5d000] px-4 py-3 text-center text-xs font-black tracking-widest text-black">
        YOUR DAILY DOSE OF NBA & WNBA BASKETBALL
      </div>

      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-6">
          <Link href="/" className="text-xl font-black tracking-tighter">
            GOSIP<span className="text-[#f5d000]">HIGHLIGHT</span>
          </Link>

          <Link
            href="/"
            className="text-xs font-black text-[#f5d000] hover:text-white"
          >
            HOME
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-5 py-16">
        <p className="text-sm font-black tracking-[0.25em] text-[#f5d000]">
          WHO WE ARE
        </p>

        <h1 className="mt-5 text-4xl font-black sm:text-6xl">
          ABOUT GOSIP HIGHLIGHT
        </h1>

        <p className="mt-8 text-lg leading-8 text-gray-300">
          Gosip Highlight Media is an independent digital sports
          media platform dedicated to covering the world of
          basketball, with a primary focus on the NBA and WNBA.
        </p>

        <section className="mt-12 space-y-5">
          <h2 className="text-2xl font-black text-[#f5d000]">
            What We Cover
          </h2>

          <p className="leading-8 text-gray-300">
            We bring basketball fans closer to the game through
            player stories, breaking developments, game analysis,
            memorable performances, rising stars, team news and
            important moments across the NBA and WNBA.
          </p>

          <p className="leading-8 text-gray-300">
            Our goal is to make basketball stories informative,
            engaging and accessible to fans.
          </p>
        </section>

        <section className="mt-12 space-y-5">
          <h2 className="text-2xl font-black text-[#f5d000]">
            Our Editorial Approach
          </h2>

          <p className="leading-8 text-gray-300">
            We aim to publish original articles, provide useful
            context and distinguish confirmed information from
            opinion and analysis. We value accuracy, transparency
            and responsible reporting.
          </p>
        </section>

        <section className="mt-12 space-y-5">
          <h2 className="text-2xl font-black text-[#f5d000]">
            Our Mission
          </h2>

          <p className="leading-8 text-gray-300">
            Our mission is to build a destination where basketball
            fans can follow the players, teams, performances and
            stories shaping the NBA and WNBA.
          </p>
        </section>

        <div className="mt-14 border-t border-white/10 pt-8">
          <Link
            href="/articles"
            className="inline-block rounded-full bg-[#f5d000] px-8 py-4 text-xs font-black text-black hover:bg-white"
          >
            EXPLORE OUR STORIES
          </Link>
        </div>
      </article>

     
<footer className="border-t border-white/10 bg-black px-5 py-10">
  <div className="mx-auto max-w-5xl">
    <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-xs font-bold">
      <Link href="/about" className="text-gray-400 hover:text-[#f5d000]">
        ABOUT US
      </Link>

      <Link href="/contact" className="text-gray-400 hover:text-[#f5d000]">
        CONTACT
      </Link>

      <Link
        href="/privacy-policy"
        className="text-gray-400 hover:text-[#f5d000]"
      >
        PRIVACY POLICY
      </Link>
    </nav>

    <p className="mt-8 text-center text-xs text-gray-500">
      © 2026 Gosip Highlight Media. All rights reserved.
    </p>
  </div>
</footer>
</main>
);
}
