import { getArticles } from "@/features/articles/api/get-articles";
import { AdminDashboard } from "@/features/articles/components/admin/admin-dashboard";

export default async function AdminPage() {
  const articles = await getArticles();

  return <AdminDashboard articles={articles} />;
}
