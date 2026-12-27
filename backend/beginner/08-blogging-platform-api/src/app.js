import express from "express";
import postsRouter from "./routes/postsRoutes.js";

const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Blog api is running");
});

app.use("/api/posts", postsRouter);

export default app;
