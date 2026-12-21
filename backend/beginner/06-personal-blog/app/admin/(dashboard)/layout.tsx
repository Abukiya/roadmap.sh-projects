import type { ReactNode } from "react";
import { AdminFooter } from "@/components/layout/admin-footer";
import { AdminHeader } from "@/components/layout/admin-header";

export default function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <AdminHeader variant="dashboard" />
      {children}
      <AdminFooter />
    </>
  );
}
