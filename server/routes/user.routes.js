import express from "express";
import { getUser, updateUser } from "../controller/user.controller.js";
let userRouter = express.Router();
userRouter.get("/getuser", getUser);
userRouter.put("/updateuser", updateUser);
export default userRouter;