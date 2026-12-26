import "dotenv/config";

const visualCrossingApiKey = process.env.VISUAL_CROSSING_API_KEY;

if (!visualCrossingApiKey) {
  throw new Error(
    "VISUAL_CROSSING_API_KEY is required. Add it to your .env file.",
  );
}

export const env = {
  visualCrossingApiKey,
  port: process.env.PORT || 3000,
};
