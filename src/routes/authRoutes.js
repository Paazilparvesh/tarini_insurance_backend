import express from "express";
import { loginUser, registerBroker } from "../controllers/authController.js";

export const authRouter = express.Router();

authRouter.post("/registerBroker", registerBroker);
authRouter.post("/loginBroker",loginUser)