import express from "express";
import { signUp, login, logOut } from "../controllers/auth.controller.js";

const authRouter = express.Router();

authRouter.post("/register", signUp);
authRouter.post("/login", login);
authRouter.post("/logout", logOut);
export default authRouter;
