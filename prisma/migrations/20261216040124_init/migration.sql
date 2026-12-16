-- CreateTable
CREATE TABLE "podcasts" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "podcasts_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "podcasts_title_idx" ON "podcasts"("title");

-- CreateIndex
CREATE INDEX "podcasts_createdAt_idx" ON "podcasts"("createdAt");
