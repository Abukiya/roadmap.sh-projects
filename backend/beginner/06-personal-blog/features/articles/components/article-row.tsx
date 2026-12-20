import Link from "next/link";
import type { Article } from "@/features/articles/types";
import {
  formatArticleDate,
  formatArticleDateAttribute,
  getReadingTimeMinutes,
} from "@/features/articles/utils/format";

interface ArticleRowProps {
  article: Article;
}

export function ArticleRow({ article }: ArticleRowProps) {
  return (
    <Link
      id={article.id}
      href={`/articles/${article.id}`}
      className="group -mx-gutter-sm grid grid-cols-1 gap-gutter-xs rounded-sm border-b border-light-outline-variant px-gutter-sm py-gutter-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary md:grid-cols-[132px_1fr] md:gap-gutter-lg"
    >
      <div className="flex flex-row items-center gap-gutter-sm pt-0.5 md:flex-col md:items-start md:gap-gutter-xs">
        <time
          dateTime={formatArticleDateAttribute(article.createdAt)}
          className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
        >
          {formatArticleDate(article.createdAt)}
        </time>
        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
          {getReadingTimeMinutes(article.content)} min read
        </span>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <h2 className="text-balance font-title text-title-lg text-light-on-surface transition-colors duration-state-change ease-state-change group-hover:text-light-primary">
          {article.title}
        </h2>
        <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
          {article.summary}
        </p>
      </div>
    </Link>
  );
}
