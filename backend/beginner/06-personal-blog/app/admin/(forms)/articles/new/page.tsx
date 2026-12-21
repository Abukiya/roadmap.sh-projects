import type { Metadata } from "next";
import { connection } from "next/server";
import { ArticleForm } from "@/features/articles/components/admin/article-form";
import { formatArticleDate } from "@/features/articles/utils/format";

export const metadata: Metadata = {
  title: "New Article — Plaintext Admin",
};

export const instant = false;

export default async function NewArticlePage() {
  await connection();
  const defaultDate = formatArticleDate(new Date().toISOString());

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-gutter-xl px-page-margin py-gutter-xl lg:py-section">
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          New article
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Write and publish a new markdown post.
        </p>
      </div>

      <ArticleForm mode="create" defaultDate={defaultDate} />
    </main>
  );
}
