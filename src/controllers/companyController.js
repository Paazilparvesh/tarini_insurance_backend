import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const companyDetails = async (req, res) => {
  try {
    const {
      company_logo,  
      company_name,
      company_code,
      person_name,
      company_email,
      phone,
      websitelink,
      address1,
      address2,
      city,
      state,
      code,
    } = req.body;

    if (!company_name ||!company_code ||!person_name ||!company_email ||!phone  ||!address1  ||!city ||!state ||!code) {
      return res.status(400).json({ message: "All Fields are Required" });
    }

    const company_exist = await prisma.insuranceCompany.findUnique({
        where:{company_name}
    })

    if(company_exist)
    {
        return res.status(400).json({message:"Company already exist"})
    }

    const company = await prisma.insuranceCompany.create({
      data: {
        company_name,
        logo:company_logo,
        company_code,
        contact_person: person_name,
        company_email,
        company_phone: phone,
        company_site: websitelink,
        company_address1: address1,
        company_address2: address2,
        city,
        state,
        pincode: code,
      },
    });


    return res.status(201).json({
      message: "Company Created Successfully",
      company_name: company.company_name,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
}


export const getCompanyInfo=async(req,res)=>{
  try {
    const user = req.user
    const companies = await prisma.insuranceCompany.findMany()
    return res.status(200).json({
      message:"Data Fetched Successfully",
      count:companies.length,
      data:companies
    })
  } catch (error) {
    console.error("Internal Server Error",error)
    return res.status(500).json({message:"Internal Server Error"})
  }
}