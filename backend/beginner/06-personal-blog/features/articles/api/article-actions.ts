"use server";

import { randomUUID } from "node:crypto";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/require-admin";
import { mutateArticles } from "@/features/articles/api/article-store";
import type {
  Article,
  ArticleFormErrors,
  ArticleFormState,
  ArticleFormValues,
} from "@/features/articles/types";
import { parsePublicationDate } from "@/features/articles/utils/article-editor";

class ArticleNotFoundError extends Error {}

function getFormString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function saveArticleAction(
  _previousState: ArticleFormState,
  formData: FormData,
): Promise<ArticleFormState> {
  await requireAdmin();

  const articleId = getFormString(formData, "articleId").trim();
  const values: ArticleFormValues = {
    title: getFormString(formData, "title").trim(),
    publicationDate: getFormString(formData, "publicationDate").trim(),
    topic: getFormString(formData, "topic").trim(),
    summary: getFormString(formData, "summary").trim(),
    content: getFormString(formData, "content"),
  };

  const fieldErrors: ArticleFormErrors = {};

  if (!values.title) {
    fieldErrors.title = "Title is required.";
  } else if (values.title.length > 200) {
    fieldErrors.title = "Title must be 200 characters or fewer.";
  }

  const createdAt = parsePublicationDate(values.publicationDate);
  if (!values.publicationDate) {
    fieldErrors.publicationDate = "Publishing date is required.";
  } else if (!createdAt) {
    fieldErrors.publicationDate = "Use a date like Dec 20, 2026.";
  }

  if (!values.topic) {
    fieldErrors.topic = "Topic is required.";
  } else if (values.topic.length > 60) {
    fieldErrors.topic = "Topic must be 60 characters or fewer.";
  }

  if (!values.summary) {
    fieldErrors.summary = "Summary is required.";
  } else if (values.summary.length > 300) {
    fieldErrors.summary = "Summary must be 300 characters or fewer.";
  }

  const content = values.content.replace(/\r\n?/g, "\n").trim();
  if (!content) {
    fieldErrors.content = "Content is required.";
  }

  if (Object.keys(fieldErrors).length > 0 || !createdAt) {
    return {
      status: "error",
      message: "Check the highlighted fields and try again.",
      fieldErrors,
      values,
    };
  }

  const title = values.title;
  const topic = values.topic;
  const summary = values.summary;

  try {
    await mutateArticles((articles) => {
      if (articleId) {
        const articleIndex = articles.findIndex(
          (article) => article.id === articleId,
        );

        if (articleIndex === -1) {
          throw new ArticleNotFoundError();
        }

        const existingArticle = articles[articleIndex];
        const updatedArticle: Article = {
          ...existingArticle,
          title,
          createdAt,
          topic,
          summary,
          content,
        };

        const nextArticles = [...articles];
        nextArticles[articleIndex] = updatedArticle;

        return { articles: nextArticles, result: undefined };
      }

      const newArticle: Article = {
        id: randomUUID(),
        createdAt,
        title,
        topic,
        summary,
        content,
      };

      return { articles: [...articles, newArticle], result: undefined };
    });
  } catch (error) {
    if (error instanceof ArticleNotFoundError) {
      return {
        status: "error",
        message: "This article no longer exists. Refresh and try again.",
        values,
      };
    }

    console.error("Failed to save article", error);

    return {
      status: "error",
      message: "Could not save the article. Please try again.",
      values,
    };
  }

  updateTag("articles");
  redirect("/admin");
}

export async function deleteArticleAction(formData: FormData): Promise<void> {
  await requireAdmin();

  const articleId = getFormString(formData, "articleId").trim();
  if (!articleId) return;

  await mutateArticles((articles) => ({
    articles: articles.filter((article) => article.id !== articleId),
    result: undefined,
  }));

  updateTag("articles");
  redirect("/admin");
}
