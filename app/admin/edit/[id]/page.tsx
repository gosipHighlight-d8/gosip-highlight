
import type { Metadata } from "next";
import EditArticleForm from "./edit-article-form";

export const instant = false;

export const metadata: Metadata = {
  title: "Edit Article | Gosip Highlight",
  description: "Edit articles in the Gosip Highlight admin dashboard.",
  robots: {
    index: false,
    follow: false,
  },
};

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditArticlePage({ params }: Props) {
  const { id } = await params;

  return <EditArticleForm id={id} />;
}
