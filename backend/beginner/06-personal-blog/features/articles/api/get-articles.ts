import { cacheTag } from "next/cache";
import { readArticlesFile } from "@/features/articles/api/article-store";
import type { Article } from "@/features/articles/types";

export async function getArticles(): Promise<Article[]> {
  "use cache";
  cacheTag("articles");

  const articles = await readArticlesFile();

  return articles.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}
