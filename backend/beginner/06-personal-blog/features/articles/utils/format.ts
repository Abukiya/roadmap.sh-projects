const WORDS_PER_MINUTE = 200;

const articleDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

export function formatArticleDate(createdAt: string): string {
  return articleDateFormatter.format(new Date(createdAt));
}

export function formatArticleDateAttribute(createdAt: string): string {
  return new Date(createdAt).toISOString().slice(0, 10);
}

export function getReadingTimeMinutes(content: string): number {
  const wordCount = content.trim().split(/\s+/).length;

  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
}

export function getArticleBodyMarkdown(content: string): string {
  return content.replace(/^\s*#\s+[^\n]*(?:\n+|$)/, "").trim();
}
