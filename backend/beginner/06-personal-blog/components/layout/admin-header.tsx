import Link from "next/link";

interface AdminHeaderProps {
  variant: "dashboard" | "back";
}

export function AdminHeader({ variant }: AdminHeaderProps) {
  return (
    <header className="border-b border-light-outline-variant">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-gutter-md px-page-margin py-gutter-md">
        <Link
          href="/"
          className="inline-flex items-baseline gap-gutter-sm rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span className="font-headline text-title-lg text-light-on-surface">
            Plaintext
          </span>
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            / Admin
          </span>
        </Link>

        {variant === "dashboard" ? (
          <Link
            href="/home"
            className="inline-flex items-center gap-gutter-xs rounded-sm font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>View public blog</span>
            <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <Link
            href="/admin"
            className="inline-flex items-center gap-gutter-xs rounded-sm font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span aria-hidden="true">←</span>
            <span>Back to dashboard</span>
          </Link>
        )}
      </div>
    </header>
  );
}
