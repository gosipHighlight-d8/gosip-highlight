
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Article = {
  id: string;
  title: string;
  category: string;
  status: string;
  created_at: string;
};

export default function AdminDashboard() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadArticles() {
      const { data, error } = await supabase
        .from("articles")
        .select("id, title, category, status, created_at")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Dashboard error:", error.message);
      } else {
        setArticles(data || []);
      }

      setLoading(false);
    }

    loadArticles();
  }, []);

  const published = articles.filter(
    (article) => article.status === "published"
  ).length;

  const drafts = articles.filter(
    (article) => article.status === "draft"
  ).length;

  const nba = articles.filter(
    (article) => article.category?.toUpperCase() === "NBA"
  ).length;

  const wnba = articles.filter(
    (article) => article.category?.toUpperCase() === "WNBA"
  ).length;

  const stats = [
    { label: "Total Articles", value: articles.length },
    { label: "Published", value: published },
    { label: "Drafts", value: drafts },
    { label: "NBA Articles", value: nba },
    { label: "WNBA Articles", value: wnba },
  ];

  return (
    <main className="min-h-screen bg-[#090909] text-white p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10">
          <div>
            <p className="text-yellow-400 font-bold text-sm tracking-widest">
              GOSIP HIGHLIGHT
            </p>
            <h1 className="text-3xl md:text-4xl font-black mt-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-400 mt-2">
              Manage your basketball news platform.
            </p>
          </div>

          <Link
            href="/admin/new"
            className="bg-yellow-400 text-black font-black px-6 py-3 rounded-xl text-center hover:bg-yellow-300"
          >
            + Create Article
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#171717] border border-white/10 rounded-2xl p-5"
            >
              <p className="text-gray-400 text-sm">{stat.label}</p>
              <p className="text-3xl font-black mt-3 text-yellow-400">
                {loading ? "..." : stat.value}
              </p>
            </div>
          ))}
        </div>

        <section className="bg-[#171717] border border-white/10 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <h2 className="text-xl font-bold">Latest Articles</h2>
            <span className="text-sm text-gray-400">
              {articles.length} articles
            </span>
          </div>

          {loading ? (
            <p className="p-6 text-gray-400">Loading articles...</p>
          ) : articles.length === 0 ? (
            <p className="p-6 text-gray-400">
              No articles found. Create your first article.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-black/30 text-gray-400 text-sm">
                  <tr>
                    <th className="p-4">Title</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Date</th>
<th className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {articles.map((article) => (
                    <tr
                      key={article.id}
                      className="border-t border-white/10"
                    >
                      <td className="p-4 font-semibold min-w-[220px]">
                        {article.title}
                      </td>
                      <td className="p-4 text-gray-300">
                        {article.category}
                      </td>
                      <td className="p-4">
                        <span className={
                          article.status === "published"
                            ? "text-green-400 font-bold"
                            : "text-yellow-400 font-bold"
                        }>
                          {article.status}
                        </span>
                      </td>
                      <td className="p-4">
  <div className="flex gap-2">
    <Link
      href={`/admin/edit/${article.id}`}
      className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-bold text-sm"
    >
      Edit
    </Link>

    <button
      onClick={async () => {
        const confirmed = window.confirm(
          "Are you sure you want to permanently delete this article?"
        );

        if (!confirmed) return;

        const { error } = await supabase
          .from("articles")
          .delete()
          .eq("id", article.id);

        if (error) {
          alert("Delete failed: " + error.message);
        } else {
          setArticles((current) =>
            current.filter((item) => item.id !== article.id)
          );
        }
      }}
      className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-sm"
    >
      Delete
    </button>
  </div>
</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/"
            className="text-gray-400 hover:text-yellow-400"
          >
            View Website →
          </Link>
          <Link
            href="/admin/new"
            className="text-gray-400 hover:text-yellow-400"
          >
            Create New Article →
          </Link>
        </div>

      </div>
    </main>
  );
}
