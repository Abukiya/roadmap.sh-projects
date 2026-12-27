import { Router } from "express";
import { getposts, getpostbyid, deletebyid } from "../services/postservices.js";
const postsRouter = Router();
// function hello() {
//   console.log("hello world");
// }
postsRouter.get("/", getposts);
postsRouter.get("/:id", getpostbyid);
postsRouter.delete("/:id", deletebyid);
export default postsRouter;
