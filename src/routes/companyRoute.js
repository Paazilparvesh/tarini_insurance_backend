import express from "express"
import { companyDetails, getCompanyInfo } from "../controllers/companyController.js"


export const companyRouter = express.Router()

companyRouter.post("/createCompany",companyDetails)
companyRouter.get("/companies",getCompanyInfo)
