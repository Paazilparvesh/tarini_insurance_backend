import express from "express"
import { companyDetails, getCompanyInfo } from "../controllers/companyController.js"
import { verifyToken } from "../middleware/authMiddleware.js"


export const companyRouter = express.Router()

companyRouter.post("/createCompany",verifyToken,companyDetails),
companyRouter.get("/getCompanyInfo",verifyToken,getCompanyInfo)