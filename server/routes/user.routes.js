import express from "express";
import {
    getUser,
    updateUser,
    getcurrentUser,
    getSuggestedUsers,
    toggleConnection,
} from "../controller/user.controller.js";
import isAuth from "../middleware/auth.middleware.js";
let userRouter = express.Router();
userRouter.get("/getuser",isAuth, getUser);
userRouter.put("/updateuser", isAuth, updateUser);
userRouter.get("/currentuser", isAuth, getcurrentUser);
userRouter.get("/suggested", isAuth, getSuggestedUsers);
userRouter.put("/connect/:id", isAuth, toggleConnection);
export default userRouter;