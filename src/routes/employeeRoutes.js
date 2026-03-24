import express from "express"
import { employeeAdd, employeeLogin } from "../controllers/employeeController.js"
import { verifyToken } from "../middleware/authMiddleware.js"


export const employeeRouter = express.Router()

employeeRouter.post("/createEmployee",verifyToken,employeeAdd)
employeeRouter.post("/registerEmployee",employeeLogin)