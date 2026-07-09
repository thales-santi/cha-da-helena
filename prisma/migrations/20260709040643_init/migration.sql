-- CreateEnum
CREATE TYPE "GuestStatus" AS ENUM ('GOING', 'NOT_GOING');

-- CreateEnum
CREATE TYPE "DiaperSize" AS ENUM ('RN', 'P', 'M', 'G', 'GG');

-- CreateEnum
CREATE TYPE "ContributionType" AS ENUM ('PIX_LIVRE', 'ITEM');

-- CreateTable
CREATE TABLE "Guest" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "status" "GuestStatus" NOT NULL,
    "diaperSize" "DiaperSize",
    "contributionType" "ContributionType",
    "contributionItem" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Guest_pkey" PRIMARY KEY ("id")
);
