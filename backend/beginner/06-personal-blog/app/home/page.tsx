import { getArticles } from "@/features/articles/api/get-articles";
import { ArticleRow } from "@/features/articles/components/article-row";
import { FeaturedArticleCard } from "@/features/articles/components/featured-article-card";

export default async function HomePage() {
  const [latestArticle, ...earlierArticles] = await getArticles();

  return (
    <main className="mx-auto flex w-full max-w-3xl min-w-0 flex-1 flex-col gap-gutter-xl px-page-margin py-gutter-xl lg:py-section">
      <header className="flex flex-col gap-gutter-sm">
        <h1 className="text-balance font-display text-display-lg-mobile text-light-on-surface lg:text-display-lg">
          Notes on making small software work.
        </h1>
        <p className="max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant">
          Articles and field notes on shipping independent software, plain-text
          workflows, and keeping things simple.
        </p>
      </header>

      {latestArticle ? (
        <section aria-label="Latest article" id="latest">
          <FeaturedArticleCard article={latestArticle} />
        </section>
      ) : (
        <section aria-label="No articles yet" className="...">
          <p>No articles published yet.</p>
        </section>
      )}

      {earlierArticles.length > 0 ? (
        <section
          aria-label="Earlier articles"
          id="archive"
          className="flex flex-col border-t border-light-outline-variant"
        >
          {earlierArticles.map((article) => (
            <ArticleRow key={article.id} article={article} />
          ))}
        </section>
      ) : null}
    </main>
  );
}
