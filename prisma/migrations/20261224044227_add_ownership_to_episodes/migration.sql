/*
  Warnings:

  - Added the required column `ownerId` to the `episodes` table without a default value. This is not possible if the table is not empty.
  - Made the column `ownerId` on table `podcasts` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "podcasts" DROP CONSTRAINT "podcasts_ownerId_fkey";

-- AlterTable
ALTER TABLE "episodes" ADD COLUMN     "ownerId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "podcasts" ALTER COLUMN "ownerId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "podcasts" ADD CONSTRAINT "podcasts_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "episodes" ADD CONSTRAINT "episodes_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
