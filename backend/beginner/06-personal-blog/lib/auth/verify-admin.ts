import { createHash, timingSafeEqual } from "node:crypto";

interface BasicCredentials {
  username: string;
  password: string;
}

function parseCredentials(header: string | null): BasicCredentials | null {
  if (!header) return null;

  const [scheme, encoded, ...extra] = header.trim().split(/\s+/);
  if (scheme?.toLowerCase() !== "basic" || !encoded || extra.length > 0) {
    return null;
  }

  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded) || encoded.length % 4 !== 0) {
    return null;
  }

  const decoded = Buffer.from(encoded, "base64").toString("utf8");
  const separator = decoded.indexOf(":");
  if (separator === -1) return null;

  return {
    username: decoded.slice(0, separator),
    password: decoded.slice(separator + 1),
  };
}

function safeEqual(a: string, b: string) {
  const aHash = createHash("sha256").update(a).digest();
  const bHash = createHash("sha256").update(b).digest();
  return timingSafeEqual(aHash, bHash);
}

export function isValidAdminAuthorization(header: string | null): boolean {
  const expectedUsername = process.env.ADMIN_USERNAME;
  const expectedPassword = process.env.ADMIN_PASSWORD;

  if (!expectedUsername || !expectedPassword) {
    console.error("ADMIN_USERNAME and ADMIN_PASSWORD must be set.");
    return false;
  }

  const credentials = parseCredentials(header);
  if (!credentials) return false;

  const usernameMatches = safeEqual(credentials.username, expectedUsername);
  const passwordMatches = safeEqual(credentials.password, expectedPassword);

  return usernameMatches && passwordMatches;
}
