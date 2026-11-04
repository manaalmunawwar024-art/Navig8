-- CreateEnum
CREATE TYPE "ResourceStatus" AS ENUM ('ACTIVE', 'OUT_OF_SERVICE', 'ARCHIVED');

-- AlterTable
ALTER TABLE "Resource" ADD COLUMN     "status" "ResourceStatus" NOT NULL DEFAULT 'ACTIVE';
