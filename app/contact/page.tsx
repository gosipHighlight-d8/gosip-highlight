
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Gosip Highlight Media through our official Instagram account.",
};

export default function ContactPage() {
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

      <article className="mx-auto max-w-4xl px-5 py-20">
        <p className="text-sm font-black tracking-[0.25em] text-[#f5d000]">
          GET IN TOUCH
        </p>

        <h1 className="mt-5 text-4xl font-black sm:text-6xl">
          CONTACT US
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-300">
          Have a question, feedback, story suggestion or business
          inquiry? We would love to hear from you.
        </p>

        <section className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-black text-[#f5d000]">
            Connect With Us on Instagram
          </h2>

          <p className="mt-4 leading-8 text-gray-300">
            Follow Gosip Highlight Media and send us a direct
            message through our official Instagram account.
          </p>

          <a
            href="https://www.instagram.com/gosiphighlight/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-[#f5d000] px-8 py-4 text-xs font-black text-black hover:bg-white"
          >
            VISIT OUR INSTAGRAM
          </a>
        </section>
      </article>

      <footer className="border-t border-white/10 bg-black px-5 py-10 text-center">
        <p className="text-xs text-gray-500">
          © 2026 Gosip Highlight Media. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
