import Link from "next/link";
import { AdminArticleList } from "@/features/articles/components/admin/admin-article-list";
import type { Article } from "@/features/articles/types";

interface AdminDashboardProps {
  articles: Article[];
}

export function AdminDashboard({ articles }: AdminDashboardProps) {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-gutter-xl px-page-margin py-gutter-xl lg:py-section">
      <div className="flex flex-wrap items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Manage articles
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Add, edit, or remove published markdown posts.
          </p>
        </div>

        <Link
          href="/admin/articles/new"
          className="inline-flex items-center gap-gutter-sm rounded bg-light-primary px-gutter-md py-gutter-sm font-label text-label-lg text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span aria-hidden="true">+</span>
          <span>New article</span>
        </Link>
      </div>

      <AdminArticleList articles={articles} />
    </main>
  );
}
