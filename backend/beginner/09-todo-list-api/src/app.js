//app.js
import express from "express";
import authRouter from "./routes/authRoutes.js";
import todoRouter from "./routes/todosRoutes.js";
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Todo List API",
  });
});

app.use("/auth", authRouter);
app.use("/todos", todoRouter);

export default app;
