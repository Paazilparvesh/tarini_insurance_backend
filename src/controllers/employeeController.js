import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();

export const employeeAdd = async (req, res) => {
  try {
    const { name, email, phone_no, emp_id, role_type } = req.body;

    if (!name || !email || !phone_no || !emp_id || !role_type) {
      return res.status(400).json({ message: "All Fields are Required" });
    }
    const emailExist = await prisma.employees.findUnique({
      where: { email },
    });
    if (emailExist) {
      return res.status(400).json({ message: "Email id Already Exist" });
    }

    const phone = await prisma.employees.findUnique({
      where: { phone_number: phone_no },
    });
    if (phone) {
      return res.status(400).json({ message: "Phone already exist" });
    }

    const employe_id = await prisma.employees.findUnique({
      where: { employee_id: emp_id },
    });
    if (employe_id) {
      return res.status(400).json({ message: "EmployeeId already exist" });
    }

    const new_employee = await prisma.employees.create({
      data: {
        name,
        email,
        phone_number: phone_no,
        employee_id: emp_id,
        role_type,
      },
    });
    return res.status(200).json({ message: "Employe created Successfully" });
  } catch (error) {
    console.error({ message: "Internal Server Error" }, error.message);
    return res
      .status(500)
      .json({ message: "Internal Server Error" }, error.message);
  }
};

export const employeeLogin = async (req, res) => {
  try {
    const { emp_id, userName, password } = req.body;
    if (!emp_id || !userName || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const employee = await prisma.employees.findUnique({
      where: { employee_id:emp_id }
    });

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.employees.update({
      where: { employee_id:emp_id },
      data: {
        user_name: userName,
        password: hashedPassword
      }
    });

    return res.status(200).json({
      message: "User Login Created Successfully"
    });

  } catch (error) {
    console.log("Something Went Wrong", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};