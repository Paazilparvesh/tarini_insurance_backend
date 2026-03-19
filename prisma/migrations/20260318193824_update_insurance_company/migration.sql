/*
  Warnings:

  - You are about to drop the `insuranceCompany` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "insuranceCompany";

-- CreateTable
CREATE TABLE "InsuranceCompany" (
    "id" SERIAL NOT NULL,
    "logo" TEXT,
    "company_name" TEXT NOT NULL,
    "company_code" TEXT NOT NULL,
    "contact_person" TEXT NOT NULL,
    "company_email" TEXT NOT NULL,
    "company_phone" TEXT NOT NULL,
    "company_site" TEXT,
    "company_address1" TEXT NOT NULL,
    "company_address2" TEXT,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "pincode" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'Inactive',
    "access" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "InsuranceCompany_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "InsuranceCompany_company_name_key" ON "InsuranceCompany"("company_name");

-- CreateIndex
CREATE UNIQUE INDEX "InsuranceCompany_company_code_key" ON "InsuranceCompany"("company_code");

-- CreateIndex
CREATE UNIQUE INDEX "InsuranceCompany_company_email_key" ON "InsuranceCompany"("company_email");

-- CreateIndex
CREATE UNIQUE INDEX "InsuranceCompany_company_phone_key" ON "InsuranceCompany"("company_phone");
