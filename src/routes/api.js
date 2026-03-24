import express from "express"
import { authRouter } from "./authRoutes.js"
import { companyRouter } from "./companyRoutes.js"
import { roleRouter } from "./roleRoutesjs"
import { employeeRouter } from "./employeeRoutes.js"


const router = express.Router()
router.use("/",authRouter)
router.use("/",companyRouter)
router.use("/",roleRouter)
router.use("/",employeeRouter)

router.use("/",(req,res)=>{
    res.json({
        message:"Available API Endpoint",
        routes:[
            "/registerBroker",
            "/loginBroker",
            "/createCompany",
            "/getCompanyInfo",
            "/addRole",
            "/getRoles",
            "/createEmployee",
            "/registerEmployee"
        ]
    })
})


export default router