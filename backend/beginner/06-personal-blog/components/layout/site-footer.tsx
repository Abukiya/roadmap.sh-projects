interface SiteFooterProps {
  articleCount: number;
}

export function SiteFooter({ articleCount }: SiteFooterProps) {
  return (
    <footer className="border-t border-light-outline-variant">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-gutter-md px-page-margin py-gutter-lg text-light-on-surface-variant">
        <span className="font-body text-body-sm">© 2026 Plaintext</span>
        <span className="font-mono text-mono-sm tabular-nums">
          {articleCount} published{" "}
          {articleCount === 1 ? "article" : "articles"}{" "}
        </span>
      </div>
    </footer>
  );
}
