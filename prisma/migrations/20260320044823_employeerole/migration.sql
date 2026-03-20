-- CreateTable
CREATE TABLE "Employeerole" (
    "id" SERIAL NOT NULL,
    "role" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Employees" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone_number" BIGINT NOT NULL,
    "employee_id" TEXT NOT NULL,
    "role_type" TEXT NOT NULL,
    "user_name" TEXT,
    "password" TEXT,

    CONSTRAINT "Employees_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Employeerole_role_key" ON "Employeerole"("role");

-- CreateIndex
CREATE UNIQUE INDEX "Employees_email_key" ON "Employees"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Employees_phone_number_key" ON "Employees"("phone_number");

-- CreateIndex
CREATE UNIQUE INDEX "Employees_employee_id_key" ON "Employees"("employee_id");
