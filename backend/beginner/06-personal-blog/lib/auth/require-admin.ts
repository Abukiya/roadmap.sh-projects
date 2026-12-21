import { headers } from "next/headers";
import { isValidAdminAuthorization } from "@/lib/auth/verify-admin";

export async function requireAdmin(): Promise<void> {
  const requestHeaders = await headers();

  if (!isValidAdminAuthorization(requestHeaders.get("authorization"))) {
    throw new Error("Unauthorized");
  }
}
