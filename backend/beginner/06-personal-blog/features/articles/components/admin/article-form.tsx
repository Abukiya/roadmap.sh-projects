"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import {
  deleteArticleAction,
  saveArticleAction,
} from "@/features/articles/api/article-actions";
import type { Article, ArticleFormState } from "@/features/articles/types";
import { DEFAULT_ARTICLE_TOPIC } from "@/features/articles/utils/article-editor";
import { formatArticleDate } from "@/features/articles/utils/format";

const initialFormState: ArticleFormState = { status: "idle" };

const inputClassName =
  "w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 transition-colors duration-state-change ease-state-change focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/30 aria-invalid:border-light-error";
const monoInputClassName = `${inputClassName} font-mono text-mono-sm`;
const cancelButtonClassName =
  "inline-flex items-center rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-label text-label-lg text-light-on-surface transition-colors duration-state-change ease-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary";
const submitButtonClassName =
  "inline-flex items-center rounded bg-light-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:cursor-not-allowed disabled:opacity-60";

type ArticleFormProps =
  | { mode: "create"; defaultDate: string; article?: never }
  | { mode: "edit"; article: Article; defaultDate?: never };

export function ArticleForm(props: ArticleFormProps) {
  const { mode } = props;
  const article = props.mode === "edit" ? props.article : null;
  const isEditing = mode === "edit";
  const [state, formAction, pending] = useActionState(
    saveArticleAction,
    initialFormState,
  );
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  const fieldErrors = state.fieldErrors ?? {};
  const values = state.values;
  const title = values?.title ?? article?.title ?? "";
  const publicationDate =
    values?.publicationDate ??
    (article
      ? formatArticleDate(article.createdAt)
      : props.mode === "create"
        ? props.defaultDate
        : "");
  const topic = values?.topic ?? article?.topic ?? DEFAULT_ARTICLE_TOPIC;
  const summary = values?.summary ?? article?.summary ?? "";
  const content = values?.content ?? article?.content ?? "";

  return (
    <form
      action={formAction}
      className="flex flex-col gap-gutter-lg rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg lg:p-gutter-xl"
    >
      {isEditing && article ? (
        <input type="hidden" name="articleId" value={article.id} />
      ) : null}

      <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-[1fr_180px_160px]">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface">
            Article title
          </span>
          <input
            ref={titleInputRef}
            id="input-title"
            name="title"
            type="text"
            required
            defaultValue={title}
            placeholder="e.g., Keeping dependencies to zero"
            aria-invalid={Boolean(fieldErrors.title)}
            aria-describedby={fieldErrors.title ? "title-error" : undefined}
            className={inputClassName}
          />
          {fieldErrors.title ? (
            <span
              id="title-error"
              className="font-body text-body-sm text-light-error"
            >
              {fieldErrors.title}
            </span>
          ) : null}
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface">
            Publishing date
          </span>
          <input
            id="input-date"
            name="publicationDate"
            type="text"
            required
            defaultValue={publicationDate}
            placeholder="Dec 20, 2026"
            aria-invalid={Boolean(fieldErrors.publicationDate)}
            aria-describedby={
              fieldErrors.publicationDate ? "publication-date-error" : undefined
            }
            className={`${monoInputClassName} tabular-nums`}
          />
          {fieldErrors.publicationDate ? (
            <span
              id="publication-date-error"
              className="font-body text-body-sm text-light-error"
            >
              {fieldErrors.publicationDate}
            </span>
          ) : null}
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-surface">
            Topic
          </span>
          <input
            id="input-topic"
            name="topic"
            type="text"
            required
            defaultValue={topic}
            placeholder="Markdown"
            aria-invalid={Boolean(fieldErrors.topic)}
            aria-describedby={fieldErrors.topic ? "topic-error" : undefined}
            className={monoInputClassName}
          />
          {fieldErrors.topic ? (
            <span
              id="topic-error"
              className="font-body text-body-sm text-light-error"
            >
              {fieldErrors.topic}
            </span>
          ) : null}
        </label>
      </div>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-light-on-surface">
          Summary
        </span>
        <textarea
          id="input-summary"
          name="summary"
          rows={2}
          required
          defaultValue={summary}
          placeholder="One concise sentence describing the article..."
          aria-invalid={Boolean(fieldErrors.summary)}
          aria-describedby={fieldErrors.summary ? "summary-error" : undefined}
          className={`${inputClassName} resize-y`}
        />
        {fieldErrors.summary ? (
          <span
            id="summary-error"
            className="font-body text-body-sm text-light-error"
          >
            {fieldErrors.summary}
          </span>
        ) : null}
      </label>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-light-on-surface">
          Content (Markdown)
        </span>
        <textarea
          id="input-content"
          name="content"
          rows={12}
          required
          defaultValue={content}
          placeholder="Write your article in plain markdown..."
          aria-invalid={Boolean(fieldErrors.content)}
          aria-describedby={fieldErrors.content ? "content-error" : undefined}
          className={`${monoInputClassName} resize-y`}
        />
        {fieldErrors.content ? (
          <span
            id="content-error"
            className="font-body text-body-sm text-light-error"
          >
            {fieldErrors.content}
          </span>
        ) : null}
      </label>

      {state.status === "error" && state.message ? (
        <p role="alert" className="font-body text-body-sm text-light-error">
          {state.message}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
        {isEditing && article ? (
          <button
            type="submit"
            formAction={deleteArticleAction}
            formNoValidate
            className="rounded-sm px-gutter-sm py-gutter-xs font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-light-error focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Delete article
          </button>
        ) : (
          <span aria-hidden="true" />
        )}

        <div className="flex items-center gap-gutter-md">
          <Link href="/admin" className={cancelButtonClassName}>
            Cancel
          </Link>
          <button
            type="submit"
            disabled={pending}
            className={submitButtonClassName}
          >
            {pending ? "Saving…" : isEditing ? "Update" : "Publish"}
          </button>
        </div>
      </div>
    </form>
  );
}
