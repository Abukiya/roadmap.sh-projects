import { readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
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
    typeof article.content === "string" &&
    (article.topic === undefined || typeof article.topic === "string")
  );
}

export async function readArticlesFile(): Promise<Article[]> {
  const raw = await readFile(articlesFilePath, "utf8");
  const parsed: unknown = JSON.parse(raw);

  if (!Array.isArray(parsed) || !parsed.every(isArticle)) {
    throw new Error("data/articles.json must contain an array of articles");
  }

  return parsed;
}

async function writeArticlesFile(articles: Article[]): Promise<void> {
  const tempFilePath = `${articlesFilePath}.${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2)}.tmp`;

  try {
    await writeFile(tempFilePath, `${JSON.stringify(articles, null, 2)}\n`, "utf8");
    await rename(tempFilePath, articlesFilePath);
  } catch (error) {
    await unlink(tempFilePath).catch(() => undefined);
    throw error;
  }
}

let mutationQueue: Promise<void> = Promise.resolve();

export function mutateArticles<T>(
  mutator: (
    articles: Article[],
  ) =>
    | { articles: Article[]; result: T }
    | Promise<{ articles: Article[]; result: T }>,
): Promise<T> {
  const run = mutationQueue.then(async () => {
    const articles = await readArticlesFile();
    const outcome = await mutator(articles);
    await writeArticlesFile(outcome.articles);
    return outcome.result;
  });

  mutationQueue = run.then(
    () => undefined,
    () => undefined,
  );

  return run;
}
