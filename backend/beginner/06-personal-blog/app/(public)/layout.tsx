import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getArticles } from "@/features/articles/api/get-articles";

export default async function PublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  const articleCount = (await getArticles()).length;

  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter articleCount={articleCount} />
    </>
  );
}
