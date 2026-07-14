CREATE TABLE "LeadCapture" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "source" TEXT NOT NULL DEFAULT 'lead_magnet_popup',
    "leadMagnetId" TEXT NOT NULL,
    "leadMagnetTitle" TEXT,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "emailMessageId" TEXT,
    "sentAt" TIMESTAMP(3),
    "failedAt" TIMESTAMP(3),
    "errorMessage" TEXT,
    "loopsSyncedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LeadCapture_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "LeadCapture_email_idx" ON "LeadCapture"("email");
CREATE INDEX "LeadCapture_leadMagnetId_idx" ON "LeadCapture"("leadMagnetId");
CREATE INDEX "LeadCapture_createdAt_idx" ON "LeadCapture"("createdAt");
