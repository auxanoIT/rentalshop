-- CreateEnum
CREATE TYPE "IdentityVerificationStatus" AS ENUM ('PENDING', 'VERIFIED', 'MANUAL_REVIEW', 'ADMIN_APPROVED', 'REJECTED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "IdentityVerificationMethod" AS ENUM ('NIN_LOOKUP', 'ORGANISATION_DOCUMENTS');

-- AlterEnum
ALTER TYPE "PaymentStatus" ADD VALUE 'REFUND_PENDING' BEFORE 'REFUNDED';

-- AlterTable
ALTER TABLE "Customer" ADD COLUMN "dateOfBirth" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "CustomerDocument" ADD COLUMN "identityVerificationId" TEXT;

-- CreateTable
CREATE TABLE "IdentityVerification" (
    "id" TEXT NOT NULL,
    "requestId" TEXT NOT NULL,
    "orderId" TEXT,
    "method" "IdentityVerificationMethod" NOT NULL,
    "status" "IdentityVerificationStatus" NOT NULL DEFAULT 'PENDING',
    "ninHash" TEXT,
    "ninLast4" TEXT,
    "ipHash" TEXT,
    "submittedFirstName" TEXT,
    "submittedMiddleName" TEXT,
    "submittedLastName" TEXT,
    "dateOfBirth" TIMESTAMP(3),
    "organisationName" TEXT,
    "registrationNumber" TEXT,
    "firstNameMatch" BOOLEAN,
    "lastNameMatch" BOOLEAN,
    "dateOfBirthMatch" BOOLEAN,
    "providerReference" TEXT,
    "failureCategory" TEXT,
    "uploadCount" INTEGER NOT NULL DEFAULT 0,
    "consentAt" TIMESTAMP(3) NOT NULL,
    "verifiedAt" TIMESTAMP(3),
    "reviewedAt" TIMESTAMP(3),
    "reviewedByAdminId" TEXT,
    "adminNote" TEXT,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "IdentityVerification_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "IdentityVerification_requestId_key" ON "IdentityVerification"("requestId");
CREATE UNIQUE INDEX "IdentityVerification_orderId_key" ON "IdentityVerification"("orderId");
CREATE INDEX "IdentityVerification_status_createdAt_idx" ON "IdentityVerification"("status", "createdAt");
CREATE INDEX "IdentityVerification_ninHash_createdAt_idx" ON "IdentityVerification"("ninHash", "createdAt");
CREATE INDEX "IdentityVerification_ipHash_createdAt_idx" ON "IdentityVerification"("ipHash", "createdAt");
CREATE INDEX "CustomerDocument_identityVerificationId_idx" ON "CustomerDocument"("identityVerificationId");

-- AddForeignKey
ALTER TABLE "IdentityVerification" ADD CONSTRAINT "IdentityVerification_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "RentalOrder"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "IdentityVerification" ADD CONSTRAINT "IdentityVerification_reviewedByAdminId_fkey" FOREIGN KEY ("reviewedByAdminId") REFERENCES "AdminUser"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "CustomerDocument" ADD CONSTRAINT "CustomerDocument_identityVerificationId_fkey" FOREIGN KEY ("identityVerificationId") REFERENCES "IdentityVerification"("id") ON DELETE SET NULL ON UPDATE CASCADE;
