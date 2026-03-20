-- CreateTable
CREATE TABLE "BrokerUser" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BrokerUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InsuranceCompany" (
    "id" SERIAL NOT NULL,
    "logo" TEXT,
    "company_name" TEXT NOT NULL,
    "company_code" TEXT NOT NULL,
    "contact_person" TEXT NOT NULL,
    "company_email" TEXT NOT NULL,
    "company_phone" BIGINT NOT NULL,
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
CREATE UNIQUE INDEX "BrokerUser_email_key" ON "BrokerUser"("email");

-- CreateIndex
CREATE UNIQUE INDEX "InsuranceCompany_company_name_key" ON "InsuranceCompany"("company_name");

-- CreateIndex
CREATE UNIQUE INDEX "InsuranceCompany_company_code_key" ON "InsuranceCompany"("company_code");

-- CreateIndex
CREATE UNIQUE INDEX "InsuranceCompany_company_email_key" ON "InsuranceCompany"("company_email");

-- CreateIndex
CREATE UNIQUE INDEX "InsuranceCompany_company_phone_key" ON "InsuranceCompany"("company_phone");
