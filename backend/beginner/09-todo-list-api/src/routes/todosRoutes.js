import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { createTodo, getTodos } from "../controllers/todoControllers.js";
import { getTodoById } from "../controllers/todoControllers.js";
const todoRouter = Router();

todoRouter.post("/", authMiddleware, createTodo);
todoRouter.get("/", authMiddleware, getTodos);
todoRouter.get("/:id", authMiddleware, getTodoById);

export default todoRouter;
