import { redirect } from "next/navigation";
import { getArticles } from "@/features/articles/api/get-articles";

export default async function ArticlesPage() {
  const [latestArticle] = await getArticles();

  if (latestArticle) {
    redirect(`/articles/${latestArticle.id}`);
  }

  redirect("/home");
}
