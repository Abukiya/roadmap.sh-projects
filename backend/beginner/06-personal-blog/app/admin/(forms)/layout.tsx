import type { ReactNode } from "react";
import { AdminFooter } from "@/components/layout/admin-footer";
import { AdminHeader } from "@/components/layout/admin-header";

export default function AdminArticleFormLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <AdminHeader variant="back" />
      {children}
      <AdminFooter />
    </>
  );
}
