import "dotenv/config";

const databaseUrl = process.env.DATABASE_URL;
const jwtSecret = process.env.JWT_SECRET;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required. Add it to your .env file.");
}

if (!jwtSecret) {
  throw new Error("JWT_SECRET is required. Add it to your .env file.");
}

export const env = {
  databaseUrl,
  jwtSecret,
  port: process.env.PORT || 3000,
};
