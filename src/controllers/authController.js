import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
const prisma = new PrismaClient();

export const registerBroker = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !name || !password) {
      return res.status(400).json("All Fields are Required");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.brokerUser.create({
      data: { name, email, password: hashedPassword },
    });

    res.status(200).json({ message: "Broker User Registered Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Something went wrong", error);
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All Fields are Required" });
    }

    const user = await prisma.brokerUser.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Password" });
    }

    const accesstoken = jwt.sign(
      {
        id:user.id,
        email:user.email
      },
      process.env.JWT_ACCESS_SECRET,
      {expiresIn:"24h"}
    )

    const refreshtoken = jwt.sign({
      id:user.id
    },
    process.env.JWT_REFERESH_SECRET,{expiresIn:"10d"}
  )

    return res.status(200).json({
      message: "Login Successful",
      accesstoken,
      refreshtoken
    });

  } catch (error) {
    console.error("Something went wrong", error);
    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};
