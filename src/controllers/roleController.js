import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

export const roleDetails = async (req,res)=>{
    try {
        const {name} = req.body

        const role = await prisma.employeerole.create
    } catch (error) {
        
    }
}