//app.js
import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Todo List API",
  });
});

app.post("/", (req, res) => {
  const body = req.body;
  res.json(body);
});

export default app;
