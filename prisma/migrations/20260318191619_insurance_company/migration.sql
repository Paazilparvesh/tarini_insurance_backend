-- CreateTable
CREATE TABLE "insuranceCompany" (
    "id" SERIAL NOT NULL,
    "logo" TEXT NOT NULL,
    "company_name" TEXT NOT NULL,
    "company_code" TEXT NOT NULL,
    "contact_person" TEXT NOT NULL,
    "company_email" TEXT NOT NULL,
    "company_phone" TEXT NOT NULL,
    "company_site" TEXT NOT NULL,
    "company_address1" TEXT NOT NULL,
    "company_address2" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "pincode" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'Inactive',
    "access" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "insuranceCompany_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "insuranceCompany_company_name_key" ON "insuranceCompany"("company_name");

-- CreateIndex
CREATE UNIQUE INDEX "insuranceCompany_company_code_key" ON "insuranceCompany"("company_code");

-- CreateIndex
CREATE UNIQUE INDEX "insuranceCompany_company_email_key" ON "insuranceCompany"("company_email");

-- CreateIndex
CREATE UNIQUE INDEX "insuranceCompany_company_phone_key" ON "insuranceCompany"("company_phone");
