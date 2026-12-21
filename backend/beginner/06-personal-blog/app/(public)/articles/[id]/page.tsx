import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticles } from "@/features/articles/api/get-articles";
import { ArticleContent } from "@/features/articles/components/article-content";
import { ArticleNavigation } from "@/features/articles/components/article-navigation";
import {
  formatArticleDate,
  formatArticleDateAttribute,
  getReadingTimeMinutes,
} from "@/features/articles/utils/format";

export const instant = false;

interface ArticlePageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const articles = await getArticles();

  return articles.map((article) => ({ id: article.id }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { id } = await params;
  const articles = await getArticles();
  const article = articles.find((candidate) => candidate.id === id);

  if (!article) {
    return { title: "Article not found — Plaintext" };
  }

  return {
    title: `${article.title} — Plaintext`,
    description: article.summary,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params;
  const articles = await getArticles();
  const articleIndex = articles.findIndex((candidate) => candidate.id === id);
  const article = articles[articleIndex];

  if (!article) {
    notFound();
  }

  const nextArticle = articles[articleIndex + 1];

  return (
    <main className="mx-auto flex w-full max-w-3xl min-w-0 flex-1 flex-col px-page-margin py-gutter-xl lg:py-section">
      <article className="flex flex-col gap-gutter-xl">
        <header className="flex flex-col gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <Link
              href="/home"
              className="inline-flex items-center gap-gutter-xs rounded-sm font-label text-label-md text-light-primary transition-colors duration-state-change ease-state-change hover:text-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span aria-hidden="true">←</span>
              <span>All articles</span>
            </Link>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <time
                dateTime={formatArticleDateAttribute(article.createdAt)}
                className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
              >
                {formatArticleDate(article.createdAt)}
              </time>
              <span className="text-light-outline-variant" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {getReadingTimeMinutes(article.content)} min read
              </span>
            </div>
          </div>

          <h1 className="text-balance font-display text-display-lg-mobile text-light-on-surface lg:text-display-lg">
            {article.title}
          </h1>

          <p className="max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant">
            {article.summary}
          </p>
        </header>

        <ArticleContent content={article.content} />

        <ArticleNavigation nextArticle={nextArticle} />
      </article>
    </main>
  );
}
