import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
} from "../controllers/todoControllers.js";
const todoRouter = Router();

todoRouter.post("/", authMiddleware, createTodo);
todoRouter.get("/", authMiddleware, getTodos);
todoRouter.get("/:id", authMiddleware, getTodoById);
todoRouter.put("/:id", authMiddleware, updateTodo);
todoRouter.delete("/:id", authMiddleware, deleteTodo);
export default todoRouter;
