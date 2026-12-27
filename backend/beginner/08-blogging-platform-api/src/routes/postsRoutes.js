import { Router } from "express";
import {
  getposts,
  getpostbyid,
  deletebyid,
  updateapost,
  createpost,
} from "../services/postservices.js";
const postsRouter = Router();
// function hello() {
//   console.log("hello world");
// }
postsRouter.get("/", getposts);
postsRouter.get("/:id", getpostbyid);
postsRouter.delete("/:id", deletebyid);
postsRouter.put("/:id", updateapost);
postsRouter.post("/", createpost);
export default postsRouter;
