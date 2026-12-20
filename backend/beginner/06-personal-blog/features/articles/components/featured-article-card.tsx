import Link from "next/link";
import type { Article } from "@/features/articles/types";
import {
  formatArticleDate,
  formatArticleDateAttribute,
  getReadingTimeMinutes,
} from "@/features/articles/utils/format";

interface FeaturedArticleCardProps {
  article: Article;
}

export function FeaturedArticleCard({ article }: FeaturedArticleCardProps) {
  return (
    <Link
      id={article.id}
      href={`/articles/${article.id}`}
      className="group block rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg transition-colors duration-state-change ease-state-change hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary lg:p-gutter-xl"
    >
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="font-label text-label-sm text-light-primary">
            Latest
          </span>
          <span className="text-light-outline-variant" aria-hidden="true">
            /
          </span>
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

        <h2 className="text-balance font-headline text-headline-md text-light-on-surface transition-colors duration-state-change ease-state-change group-hover:text-light-primary">
          {article.title}
        </h2>

        <p className="max-w-prose text-pretty font-body text-body-md text-light-on-surface-variant">
          {article.summary}
        </p>
      </div>
    </Link>
  );
}
