import "dotenv/config";

const databaseurl = process.env.DATABASE_URL;

if (!databaseurl) {
  throw new Error(" DATABASE_URL is required. Add it to your .env file.");
}

export const env = {
  databaseurl,
  port: process.env.PORT || 3000,
};
