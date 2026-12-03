
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function NewArticlePage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("NBA");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [status, setStatus] = useState("draft");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  function createSlug(value: string) {
    return value.toLowerCase().trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function handleImageChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setMessage("Please select a JPEG, PNG, WebP or GIF image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
    setMessage("");
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      let imageUrl = "";

      if (imageFile) {
        const extension = imageFile.name.split(".").pop() || "jpg";
        const filePath = `${crypto.randomUUID()}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from("article-images")
          .upload(filePath, imageFile, {
            contentType: imageFile.type,
            upsert: false,
          });

        if (uploadError) {
          throw new Error("Image upload failed: " + uploadError.message);
        }

        const { data } = supabase.storage
          .from("article-images")
          .getPublicUrl(filePath);

        imageUrl = data.publicUrl;
      }

      const { error } = await supabase.from("articles").insert({
        title,
        slug: createSlug(title),
        category,
        description,
        content,
        image_url: imageUrl || null,
        status,
      });

      if (error) {
        throw new Error("Article save failed: " + error.message);
      }

      setMessage(
        status === "published"
          ? "Article published successfully!"
          : "Article saved as a draft successfully!"
      );

      setTitle("");
      setCategory("NBA");
      setDescription("");
      setContent("");
      setImageFile(null);
      setPreview("");
      setStatus("draft");

      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#090909] px-5 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <a
          href="/admin"
          className="mb-8 inline-block text-sm text-yellow-400 hover:underline"
        >
          ← Back to Dashboard
        </a>

        <h1 className="mb-2 text-3xl font-black">
          Create New Article
        </h1>

        <p className="mb-8 text-gray-400">
          Write and publish your latest basketball stories.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-white/10 bg-[#151515] p-6"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Article Headline
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter your article headline"
              className="w-full rounded-xl border border-white/10 bg-[#222] p-4 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#222] p-4 text-white"
            >
              <option value="NBA">NBA</option>
              <option value="WNBA">WNBA</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Article Description
            </label>
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Write a short article summary"
              className="w-full rounded-xl border border-white/10 bg-[#222] p-4 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Full Article Content
            </label>
            <textarea
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={12}
              placeholder="Write your complete article here..."
              className="w-full rounded-xl border border-white/10 bg-[#222] p-4 text-white"
            />
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold">
              Featured Image
            </label>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/20 bg-[#202020] p-8 text-center hover:border-yellow-400">
              <span className="mb-2 text-3xl">📸</span>
              <span className="font-bold text-yellow-400">
                Choose Image
              </span>
              <span className="mt-2 text-xs text-gray-400">
                JPEG, PNG, WebP or GIF · Maximum 5 MB
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {preview && (
              <div className="mt-4">
                <img
                  src={preview}
                  alt="Featured image preview"
                  className="max-h-72 w-full rounded-xl object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImageFile(null);
                    setPreview("");
                  }}
                  className="mt-3 text-sm text-red-400 hover:underline"
                >
                  Remove image
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Publishing Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#222] p-4 text-white"
            >
              <option value="draft">Save as Draft</option>
              <option value="published">Publish Article</option>
            </select>
          </div>

          {message && (
            <p className="rounded-xl bg-white/5 p-4 text-sm text-yellow-300">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-xl bg-yellow-400 px-6 py-4 font-bold text-black hover:bg-yellow-300 disabled:opacity-50"
          >
            {saving ? "Uploading and Saving..." : "Save Article"}
          </button>
        </form>
      </div>
    </main>
  );
}
