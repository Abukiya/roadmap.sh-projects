import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isValidAdminAuthorization } from "@/lib/auth/verify-admin";

const REALM = "admin";

function unauthorized() {
  return new NextResponse("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": `Basic realm="${REALM}", charset="UTF-8"`,
      "Cache-Control": "no-store",
    },
  });
}

export function proxy(request: NextRequest) {
  if (!isValidAdminAuthorization(request.headers.get("authorization"))) {
    return unauthorized();
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/admin/:path*",
};
