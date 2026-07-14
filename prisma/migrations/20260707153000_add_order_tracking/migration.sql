CREATE TYPE "TimelineVisibility" AS ENUM ('CUSTOMER', 'ADMIN');
CREATE TYPE "NotificationChannel" AS ENUM ('EMAIL', 'WHATSAPP', 'SMS');
CREATE TYPE "NotificationStatus" AS ENUM ('PENDING', 'SENT', 'SKIPPED', 'FAILED');

ALTER TABLE "RentalOrder" ADD COLUMN "trackingToken" TEXT;

UPDATE "RentalOrder"
SET "trackingToken" = md5(random()::text || clock_timestamp()::text || "id")
WHERE "trackingToken" IS NULL;

ALTER TABLE "RentalOrder" ALTER COLUMN "trackingToken" SET NOT NULL;
CREATE UNIQUE INDEX "RentalOrder_trackingToken_key" ON "RentalOrder"("trackingToken");
CREATE INDEX "RentalOrder_trackingToken_idx" ON "RentalOrder"("trackingToken");

CREATE TABLE "OrderTimelineEvent" (
  "id" TEXT NOT NULL,
  "orderId" TEXT NOT NULL,
  "key" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "body" TEXT,
  "visibility" "TimelineVisibility" NOT NULL DEFAULT 'CUSTOMER',
  "occurredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "OrderTimelineEvent_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "NotificationLog" (
  "id" TEXT NOT NULL,
  "orderId" TEXT NOT NULL,
  "key" TEXT NOT NULL,
  "channel" "NotificationChannel" NOT NULL DEFAULT 'EMAIL',
  "recipient" TEXT NOT NULL,
  "status" "NotificationStatus" NOT NULL DEFAULT 'PENDING',
  "messageId" TEXT,
  "errorMessage" TEXT,
  "sentAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "NotificationLog_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "OrderTimelineEvent_orderId_idx" ON "OrderTimelineEvent"("orderId");
CREATE INDEX "OrderTimelineEvent_key_idx" ON "OrderTimelineEvent"("key");
CREATE INDEX "OrderTimelineEvent_visibility_idx" ON "OrderTimelineEvent"("visibility");

CREATE INDEX "NotificationLog_orderId_idx" ON "NotificationLog"("orderId");
CREATE INDEX "NotificationLog_key_idx" ON "NotificationLog"("key");
CREATE INDEX "NotificationLog_status_idx" ON "NotificationLog"("status");
CREATE UNIQUE INDEX "NotificationLog_orderId_key_channel_recipient_key" ON "NotificationLog"("orderId", "key", "channel", "recipient");

ALTER TABLE "OrderTimelineEvent" ADD CONSTRAINT "OrderTimelineEvent_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "RentalOrder"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "NotificationLog" ADD CONSTRAINT "NotificationLog_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "RentalOrder"("id") ON DELETE CASCADE ON UPDATE CASCADE;
