import express from "express";
import {errorHandler} from "../utils/errorHandle";
import { authMiddleware } from "../middleware/authMiddleware";
import UserController from "../controller/userController";

const userRouter = express.Router();

userRouter.post("/register", authMiddleware, errorHandler(UserController.register));

export default userRouter;