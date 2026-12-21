import Link from "next/link";
import { getArticles } from "@/features/articles/api/get-articles";

export default async function Home() {
  const articles = await getArticles();
  const count = articles.length;
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-page-margin py-section">
      <section
        aria-labelledby="landing-heading"
        className="flex flex-col gap-gutter-lg py-gutter-xl lg:py-section"
      >
        <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
          Plain-text publishing &amp; small tools · {count}{" "}
          {count === 1 ? "article" : "articles"}
        </p>
        <h1
          id="landing-heading"
          className="max-w-4xl text-balance font-display text-display-xl-mobile text-light-on-surface lg:text-display-xl"
        >
          Notes on making small software work.
        </h1>
        <p className="max-w-2xl text-pretty font-body text-body-lg text-light-on-surface-variant lg:text-body-xl">
          Articles and field notes on shipping independent software, plain-text
          workflows, and keeping things simple.
        </p>

        <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
          <Link
            href="/articles"
            className="inline-flex items-center gap-gutter-sm rounded bg-light-primary px-gutter-lg py-gutter-md font-label text-label-lg text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Read latest article</span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/home"
            className="inline-flex items-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-gutter-md font-label text-label-lg text-light-on-surface transition-colors duration-state-change ease-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Browse all articles</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
