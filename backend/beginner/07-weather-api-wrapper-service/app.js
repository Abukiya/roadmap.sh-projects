import express from "express";
import { logger, responseTimeLogger } from "./middleware/logger.js";
import { limiter } from "./middleware/rateLimiter.js";
import weatherRouter from "./routes/weatherRoutes.js";

const app = express();

app.use(express.json());
app.use(logger);
app.use(responseTimeLogger);
app.use(limiter);

app.get("/", (req, res) => {
  res.send("Weather API is running!");
});

app.use("/api/weather", weatherRouter);

export default app;
