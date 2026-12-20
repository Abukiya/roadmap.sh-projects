import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheTag } from "next/cache";
import type { Article } from "@/features/articles/types";

const articlesFilePath = path.join(process.cwd(), "data", "articles.json");

function isArticle(value: unknown): value is Article {
  if (typeof value !== "object" || value === null) return false;

  const article = value as Record<string, unknown>;

  return (
    typeof article.id === "string" &&
    typeof article.createdAt === "string" &&
    typeof article.title === "string" &&
    typeof article.summary === "string" &&
    typeof article.content === "string"
  );
}

export async function getArticles(): Promise<Article[]> {
  "use cache";
  cacheTag("articles");

  const raw = await readFile(articlesFilePath, "utf8");
  const parsed: unknown = JSON.parse(raw);

  if (!Array.isArray(parsed) || !parsed.every(isArticle)) {
    throw new Error("data/articles.json must contain an array of articles");
  }

  return parsed.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}
