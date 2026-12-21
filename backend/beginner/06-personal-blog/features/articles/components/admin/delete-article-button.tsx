"use client";

import { useFormStatus } from "react-dom";

interface DeleteArticleButtonProps {
  articleTitle: string;
}

export function DeleteArticleButton({ articleTitle }: DeleteArticleButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={`Delete ${articleTitle}`}
      className="rounded-sm px-gutter-sm py-gutter-xs font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-light-error focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
