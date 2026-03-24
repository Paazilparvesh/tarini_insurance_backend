import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const roleDetails = async (req, res) => {
  try {
    const { name } = req.body;
    const existingRole = await prisma.employeerole.findUnique({
      where: { role: name },
    });

    if (existingRole) {
      return res.status(400).json({ message: "Role already exists" });
    }

    const role = await prisma.employeerole.create({
      data: { role: name },
    })

    res.status(200).json({ message: "Role created successfully" }, role);
  } catch (error) {
    console.error("Server Error", error)
    return res.status(500).json({ message: "Internal Server Error" }, error.message);
  }
};



export const getRole = async (req,res)=>{
    try {
        const user = req.user
        const roleDetails = await prisma.employeerole.findMany()
        return res.status(200).json({
            message:"Role Fetched Successfully",
            data:roleDetails
        })
    } catch (error) {
        console.error("Internal Servevr Error",error)
        return res.status(500).json({message:"Internal Server Error"},error.message)
    }

}