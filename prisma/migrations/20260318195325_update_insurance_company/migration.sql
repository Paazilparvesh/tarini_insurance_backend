/*
  Warnings:

  - Changed the type of `company_phone` on the `InsuranceCompany` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "InsuranceCompany" DROP COLUMN "company_phone",
ADD COLUMN     "company_phone" BIGINT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "InsuranceCompany_company_phone_key" ON "InsuranceCompany"("company_phone");
