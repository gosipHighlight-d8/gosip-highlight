
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Props = {
  params: Promise<{ id: string }>;
};

export default function EditArticlePage({ params }: Props) {
  const router = useRouter();

  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("NBA");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [status, setStatus] = useState("draft");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadArticle() {
      try {
        const resolvedParams = await params;
        const articleId = resolvedParams.id;

        if (cancelled) return;

        setId(articleId);

        const { data, error } = await supabase
          .from("articles")
          .select("*")
          .eq("id", articleId)
          .single();

        if (cancelled) return;

        if (error) {
          setMessage("Could not load article: " + error.message);
        } else {
          setTitle(data.title || "");
          setCategory(data.category || "NBA");
          setDescription(data.description || "");
          setContent(data.content || "");
          setImageUrl(data.image_url || "");
          setStatus(data.status || "draft");
        }
      } catch {
        if (!cancelled) {
          setMessage("Could not load article.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadArticle();

    return () => {
      cancelled = true;
    };
  }, [params]);

  function createSlug(value: string) {
    return value.toLowerCase().trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    const { error } = await supabase
      .from("articles")
      .update({
        title,
        slug: createSlug(title),
        category,
        description,
        content,
        image_url: imageUrl || null,
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    setSaving(false);

    if (error) {
      setMessage("Update failed: " + error.message);
      return;
    }

    setMessage("Article updated successfully!");
    router.refresh();
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#090909] text-white p-8">
        Loading article...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090909] text-white p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        <Link href="/admin" className="text-yellow-400 hover:underline">
          ← Back to Dashboard
        </Link>

        <h1 className="text-3xl font-black mt-6 mb-8">
          Edit Article
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2 font-semibold">Article Title</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#171717] border border-white/20 rounded-xl p-4"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#171717] border border-white/20 rounded-xl p-4"
            >
              <option value="NBA">NBA</option>
              <option value="WNBA">WNBA</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-semibold">Description</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#171717] border border-white/20 rounded-xl p-4"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Article Content</label>
            <textarea
              required
              rows={12}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full bg-[#171717] border border-white/20 rounded-xl p-4"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Image URL</label>
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Paste an image URL"
              className="w-full bg-[#171717] border border-white/20 rounded-xl p-4"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Article Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-[#171717] border border-white/20 rounded-xl p-4"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>

          {message && (
            <p className="text-yellow-400">{message}</p>
          )}

          <button
            type="submit"
            disabled={saving || !id}
            className="bg-yellow-400 text-black font-black px-8 py-4 rounded-xl disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </main>
  );
}
