
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase-server";

export const instant = false;

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

async function getArticle(slug: string) {
  const supabase = await createClient();

  const { data: article, error } = await supabase
    .from("articles")
    .select(
      "id, title, slug, category, description, image_url, author, content, created_at"
    )
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    console.error("Article loading error:", error.message);
    throw new Error("Could not load this article.");
  }

  return article;
}

// Automatic SEO and social media metadata
export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return {
      title: "Article Not Found | Gosip Highlight",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const siteUrl = "https://gosip-highlight.vercel.app";
  const articleUrl = `${siteUrl}/articles/${article.slug}`;

  const description =
    article.description ||
    `Read the latest ${article.category || "basketball"} news on Gosip Highlight Media.`;

  return {
    title: `${article.title} | Gosip Highlight`,
    description,

    alternates: {
      canonical: articleUrl,
    },

    openGraph: {
      title: article.title,
      description,
      url: articleUrl,
      siteName: "Gosip Highlight Media",
      type: "article",
      locale: "en_US",

      publishedTime: article.created_at,

      authors: article.author
        ? [article.author]
        : ["Gosip Highlight Media"],

      ...(article.image_url
        ? {
            images: [
              {
                url: article.image_url,
                alt: article.title,
              },
            ],
          }
        : {}),
    },

    twitter: {
      card: article.image_url
        ? "summary_large_image"
        : "summary",
      title: article.title,
      description,

      ...(article.image_url
        ? {
            images: [article.image_url],
          }
        : {}),
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  const paragraphs =
    typeof article.content === "string"
      ? article.content
          .split(/\n+/)
          .map((paragraph) => paragraph.trim())
          .filter(Boolean)
      : [];

  // Article Schema Markup for Google
  const siteUrl = "https://gosip-highlight.vercel.app";
  const articleUrl = `${siteUrl}/articles/${article.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.description || article.title,

    ...(article.image_url
      ? { image: [article.image_url] }
      : {}),

    datePublished: article.created_at,
    dateModified: article.created_at,

    author: {
      "@type": article.author ? "Person" : "Organization",
      name: article.author || "Gosip Highlight Media",
    },

    publisher: {
      "@type": "Organization",
      name: "Gosip Highlight Media",
      url: siteUrl,
    },

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },

    articleSection: article.category || "Basketball",
    inLanguage: "en-US",
  };

  return (
    <main className="min-h-screen bg-[#090909] text-white">

      {/* Google Article Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />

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
