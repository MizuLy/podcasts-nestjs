-- DropIndex
DROP INDEX "podcasts_title_idx";

-- AlterTable
ALTER TABLE "episodes" ADD COLUMN     "playCount" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "podcasts" ADD COLUMN     "ownerId" TEXT;

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "topics" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "topics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_PodcastToTopic" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_PodcastToTopic_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "topics_name_key" ON "topics"("name");

-- CreateIndex
CREATE INDEX "_PodcastToTopic_B_index" ON "_PodcastToTopic"("B");

-- CreateIndex
CREATE INDEX "episodes_playCount_idx" ON "episodes"("playCount");

-- CreateIndex
CREATE INDEX "podcasts_ownerId_idx" ON "podcasts"("ownerId");

-- AddForeignKey
ALTER TABLE "podcasts" ADD CONSTRAINT "podcasts_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PodcastToTopic" ADD CONSTRAINT "_PodcastToTopic_A_fkey" FOREIGN KEY ("A") REFERENCES "podcasts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PodcastToTopic" ADD CONSTRAINT "_PodcastToTopic_B_fkey" FOREIGN KEY ("B") REFERENCES "topics"("id") ON DELETE CASCADE ON UPDATE CASCADE;
