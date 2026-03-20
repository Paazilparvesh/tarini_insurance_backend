import jwt from "jsonwebtoken"

export const verifyToken=(req,res,next)=>{
    try {
        const authHeader = req.headers.authorization

        if(!authHeader){
            return res.status(401).json({message:"No token provided"})
        }
        const token = authHeader.split(" ")[1]

        if(!token)
        {
            return res.status(401).json({"message":"Invaid token format"})
        }
        const decode = jwt.verify(token,process.env.JWT_ACCESS_SECRET)
        req.user = decode
        next()
    } catch (error) {
        console.error("Token Error",error.message)
        return res.status(401).json({message:"Unauthorized",error:error.message})
    }
}