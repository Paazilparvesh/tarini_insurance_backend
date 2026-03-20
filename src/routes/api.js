import express from "express"
import { authRouter } from "./authRoutes.js"
import { companyRouter } from "./companyRoute.js"


const router = express.Router()
router.use("/",authRouter)
router.use("/",companyRouter)

router.use("/",(req,res)=>{
    res.json({
        message:"Available API Endpoint",
        routes:[
            "/registerBroker",
            "/loginBroker",
            "/createCompany",
            "/getCompanyInfo"
        ]
    })
})


export default router