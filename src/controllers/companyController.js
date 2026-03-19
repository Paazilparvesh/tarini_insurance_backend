import { prisma } from "../config/db.js";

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

    if (
      !company_name ||
      !company_code ||
      !person_name ||
      !company_email ||
      !phone ||
      !address1 ||
      !city ||
      !state ||
      !code
    ) {
      return res.status(400).json({ message: "All Fields are Required" });
    }

    const normalizedEmail = company_email.trim().toLowerCase();
    const parsedPhone = BigInt(phone);
    const parsedPincode = Number(code);

    if (Number.isNaN(parsedPincode)) {
      return res.status(400).json({ message: "Pincode must be a number" });
    }

    const existingCompany = await prisma.insuranceCompany.findFirst({
      where: {
        OR: [
          { company_name: company_name.trim() },
          { company_code: company_code.trim() },
          { company_email: normalizedEmail },
          { company_phone: parsedPhone },
        ],
      },
    });

    if (existingCompany) {
      return res.status(409).json({
        message: "Company already exists with the provided details",
      });
    }

    const company = await prisma.insuranceCompany.create({
      data: {
        company_name: company_name.trim(),
        logo: company_logo?.trim() || null,
        company_code: company_code.trim(),
        contact_person: person_name.trim(),
        company_email: normalizedEmail,
        company_phone: parsedPhone,
        company_site: websitelink?.trim() || null,
        company_address1: address1.trim(),
        company_address2: address2?.trim() || null,
        city: city.trim(),
        state: state.trim(),
        pincode: parsedPincode,
      },
    });

    return res.status(201).json({
      message: "Company Created Successfully",
      company_name: company.company_name,
      company_id: company.id,
    });
  } catch (error) {
    console.error(error);
    if (error instanceof SyntaxError || error instanceof RangeError) {
      return res
        .status(400)
        .json({ message: "Phone and pincode must be valid numbers" });
    }

    return res.status(500).json({ message: "Server Error" });
  }
};

export const getCompanyInfo = async (req, res) => {
  try {
    const companies = await prisma.insuranceCompany.findMany({
      orderBy: { id: "desc" },
      select: {
        id: true,
        company_name: true,
        company_code: true,
        company_email: true,
        company_phone: true,
        city: true,
        state: true,
        status: true,
        access: true,
      },
    });

    return res.status(200).json({ companies });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
};
