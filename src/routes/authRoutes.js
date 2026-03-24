import express from "express";
import { loginUser, registerBroker } from "../controllers/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

export const authRouter = express.Router();

authRouter.post("/registerBroker",verifyToken, registerBroker);
authRouter.post("/loginBroker",verifyToken,loginUser)