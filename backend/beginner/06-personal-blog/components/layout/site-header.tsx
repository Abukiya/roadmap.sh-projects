import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-gutter-md px-page-margin py-gutter-md">
        <Link
          href="/"
          className="inline-flex items-baseline gap-gutter-sm rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span className="font-headline text-title-lg text-light-on-surface">
            Plaintext
          </span>
          <span className="hidden font-mono text-mono-sm text-light-on-surface-variant sm:inline">
            / Personal blog
          </span>
        </Link>

        <span className="font-mono text-mono-sm text-light-on-surface-variant">
          Independent software
        </span>
      </div>
    </header>
  );
}
