import express from "express"
import { companyDetails } from "../controllers/companyController.js"


export const companyRouter = express.Router()

companyRouter.post("/createCompany",companyDetails)