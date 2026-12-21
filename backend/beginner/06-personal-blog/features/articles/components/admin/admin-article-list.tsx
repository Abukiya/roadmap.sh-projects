import Link from "next/link";
import { deleteArticleAction } from "@/features/articles/api/article-actions";
import { DeleteArticleButton } from "@/features/articles/components/admin/delete-article-button";
import type { Article } from "@/features/articles/types";
import { DEFAULT_ARTICLE_TOPIC } from "@/features/articles/utils/article-editor";
import {
  formatArticleDate,
  formatArticleDateAttribute,
  getReadingTimeMinutes,
} from "@/features/articles/utils/format";

interface AdminArticleListProps {
  articles: Article[];
}

export function AdminArticleList({ articles }: AdminArticleListProps) {
  return (
    <section
      aria-label="Published articles"
      className="overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-lowest"
    >
      <div className="flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface-container-low px-gutter-lg py-gutter-sm">
        <span className="font-label text-label-md text-light-on-surface-variant">
          Article
        </span>
        <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
          {articles.length} published
        </span>
      </div>

      <ul className="divide-y divide-light-outline-variant">
        {articles.length === 0 ? (
          <li className="px-gutter-lg py-gutter-xl text-center font-body text-body-md text-light-on-surface-variant">
            No articles published yet.
          </li>
        ) : (
          articles.map((article) => (
            <li
              key={article.id}
              data-article-row
              className="flex flex-col justify-between gap-gutter-md px-gutter-lg py-gutter-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-col gap-gutter-xs">
                <Link
                  href={`/articles/${article.id}`}
                  className="rounded-sm font-title text-title-md text-light-on-surface transition-colors duration-state-change ease-state-change hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  {article.title}
                </Link>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <time
                    dateTime={formatArticleDateAttribute(article.createdAt)}
                    className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant"
                  >
                    {formatArticleDate(article.createdAt)}
                  </time>
                  <span
                    className="text-light-outline-variant"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    {article.topic || DEFAULT_ARTICLE_TOPIC}
                  </span>
                  <span
                    className="text-light-outline-variant"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                  <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                    {getReadingTimeMinutes(article.content)} min read
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-gutter-md">
                <Link
                  href={`/admin/articles/${article.id}/edit`}
                  className="rounded-sm px-gutter-sm py-gutter-xs font-label text-label-md text-light-primary transition-colors duration-state-change ease-state-change hover:text-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Edit
                </Link>
                <form action={deleteArticleAction}>
                  <input type="hidden" name="articleId" value={article.id} />
                  <DeleteArticleButton articleTitle={article.title} />
                </form>
              </div>
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
