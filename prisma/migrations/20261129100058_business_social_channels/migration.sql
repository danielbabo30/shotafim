-- CreateTable
CREATE TABLE "BusinessSocialConsent" (
    "id" TEXT NOT NULL,
    "businessId" TEXT NOT NULL,
    "platform" "SocialPlatform" NOT NULL,
    "consentedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ipAddress" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BusinessSocialConsent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BusinessChannel" (
    "id" TEXT NOT NULL,
    "businessId" TEXT NOT NULL,
    "platform" "SocialPlatform" NOT NULL,
    "handle" TEXT NOT NULL,
    "channelUrl" TEXT NOT NULL,
    "followersCount" INTEGER NOT NULL DEFAULT 0,
    "isChannelVerified" BOOLEAN NOT NULL DEFAULT false,
    "isPublic" BOOLEAN NOT NULL DEFAULT false,
    "lastSyncedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "externalAccountId" TEXT,
    "oauthRefreshTokenEnc" TEXT,
    "oauthScope" TEXT,
    "oauthTokenUpdatedAt" TIMESTAMP(3),

    CONSTRAINT "BusinessChannel_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "BusinessSocialConsent_businessId_idx" ON "BusinessSocialConsent"("businessId");

-- CreateIndex
CREATE UNIQUE INDEX "BusinessSocialConsent_businessId_platform_key" ON "BusinessSocialConsent"("businessId", "platform");

-- CreateIndex
CREATE INDEX "BusinessChannel_businessId_idx" ON "BusinessChannel"("businessId");

-- CreateIndex
CREATE UNIQUE INDEX "BusinessChannel_businessId_platform_key" ON "BusinessChannel"("businessId", "platform");

-- AddForeignKey
ALTER TABLE "BusinessSocialConsent" ADD CONSTRAINT "BusinessSocialConsent_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "BusinessProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessChannel" ADD CONSTRAINT "BusinessChannel_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "BusinessProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
