import Link from "next/link";
import type { Article } from "@/features/articles/types";

interface ArticleNavigationProps {
  nextArticle?: Article;
}

export function ArticleNavigation({ nextArticle }: ArticleNavigationProps) {
  return (
    <nav
      aria-label="Article navigation"
      className="flex flex-col gap-gutter-md border-t border-light-outline-variant pt-gutter-lg sm:flex-row sm:items-center sm:justify-between"
    >
      <Link
        href="/home"
        className="inline-flex items-center gap-gutter-xs rounded-sm font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
      >
        <span aria-hidden="true">←</span>
        <span>Back to all articles</span>
      </Link>

      {nextArticle ? (
        <Link
          href={`/articles/${nextArticle.id}`}
          className="inline-flex items-center gap-gutter-xs rounded-sm font-label text-label-md text-light-primary transition-colors duration-state-change ease-state-change hover:text-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span>Next: {nextArticle.title}</span>
          <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </nav>
  );
}
