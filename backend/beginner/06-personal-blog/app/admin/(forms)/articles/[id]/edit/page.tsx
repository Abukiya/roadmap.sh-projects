import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticles } from "@/features/articles/api/get-articles";
import { ArticleForm } from "@/features/articles/components/admin/article-form";

export const instant = false;

interface EditArticlePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: EditArticlePageProps): Promise<Metadata> {
  const { id } = await params;
  const articles = await getArticles();
  const article = articles.find((candidate) => candidate.id === id);

  return {
    title: article
      ? `Update ${article.title} — Plaintext Admin`
      : "Article not found — Plaintext Admin",
  };
}

export default async function EditArticlePage({
  params,
}: EditArticlePageProps) {
  const { id } = await params;
  const articles = await getArticles();
  const article = articles.find((candidate) => candidate.id === id);

  if (!article) {
    notFound();
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-gutter-xl px-page-margin py-gutter-xl lg:py-section">
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          Update article
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Edit the post details or markdown content below.
        </p>
      </div>

      <ArticleForm mode="edit" article={article} />
    </main>
  );
}
