/*
  Warnings:

  - You are about to drop the column `updateAt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `Cinema` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `updatedAt` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Cinema" DROP CONSTRAINT "Cinema_cityId_fkey";

-- DropForeignKey
ALTER TABLE "Screen" DROP CONSTRAINT "Screen_cinemaId_fkey";

-- AlterTable
ALTER TABLE "User"
RENAME COLUMN "updateAt" TO "updatedAt";

-- DropTable
DROP TABLE "Cinema";

-- CreateTable
CREATE TABLE "CinemaHall" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "cityId" INTEGER NOT NULL,

    CONSTRAINT "CinemaHall_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CinemaHall_cityId_name_address_key" ON "CinemaHall"("cityId", "name", "address");

-- AddForeignKey
ALTER TABLE "CinemaHall" ADD CONSTRAINT "CinemaHall_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Screen" ADD CONSTRAINT "Screen_cinemaId_fkey" FOREIGN KEY ("cinemaId") REFERENCES "CinemaHall"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
