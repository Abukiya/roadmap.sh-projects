import ReactMarkdown, { type Components } from "react-markdown";
import { getArticleBodyMarkdown } from "@/features/articles/utils/format";

interface ArticleContentProps {
  content: string;
}

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h2 className="text-balance pt-gutter-sm font-headline text-headline-lg text-light-on-surface first:pt-0 bg bg-amber-300">
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h2 className="text-balance pt-gutter-sm font-headline text-headline-md text-light-on-surface first:pt-0 bg-amber-300">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-balance pt-gutter-sm font-headline text-headline-sm text-light-on-surface first:pt-0">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-pretty font-body text-body-lg text-light-on-surface bg-amber-200">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="flex list-disc flex-col gap-gutter-xs pl-gutter-lg font-body text-body-lg text-light-on-surface marker:text-light-on-surface-variant">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="flex list-decimal flex-col gap-gutter-xs pl-gutter-lg font-body text-body-lg text-light-on-surface marker:text-light-on-surface-variant">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="pl-gutter-xs text-pretty">{children}</li>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="rounded-sm text-light-primary underline underline-offset-2 transition-colors duration-state-change ease-state-change hover:text-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
    >
      {children}
    </a>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold">{children}</strong>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-light-primary pl-gutter-md text-pretty font-body text-body-lg text-light-on-surface-variant">
      {children}
    </blockquote>
  ),
  pre: ({ children }) => (
    <pre className="overflow-x-auto rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg [&>code]:block [&>code]:whitespace-pre [&>code]:rounded-none [&>code]:bg-transparent [&>code]:p-0 [&>code]:font-mono [&>code]:text-mono-sm [&>code]:text-light-on-surface">
      {children}
    </pre>
  ),
  code: ({ className, children }) => (
    <code
      className={`rounded-sm bg-light-surface-container px-gutter-xs py-0.5 font-mono text-mono-md text-light-on-surface ${className ?? ""}`}
    >
      {children}
    </code>
  ),
  hr: () => <hr className="border-light-outline-variant" />,
};

export function ArticleContent({ content }: ArticleContentProps) {
  const body = getArticleBodyMarkdown(content);

  return (
    <div className="max-w-prose min-w-0 font-body text-body-lg text-light-on-surface [&>*+*]:mt-gutter-lg [&>h2+*]:mt-gutter-md [&>h3+*]:mt-gutter-md">
      <ReactMarkdown components={markdownComponents}>{body}</ReactMarkdown>
    </div>
  );
}
