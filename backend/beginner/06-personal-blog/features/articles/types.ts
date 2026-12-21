export interface Article {
  id: string;
  createdAt: string;
  title: string;
  summary: string;
  content: string;
  topic?: string;
}

export interface ArticleFormValues {
  title: string;
  publicationDate: string;
  topic: string;
  summary: string;
  content: string;
}

export type ArticleFormField = keyof ArticleFormValues;
export type ArticleFormErrors = Partial<Record<ArticleFormField, string>>;

export interface ArticleFormState {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: ArticleFormErrors;
  values?: ArticleFormValues;
}
