-- AlterTable
ALTER TABLE "Payment" ADD COLUMN     "paymentMethod" TEXT,
ADD COLUMN     "phone" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "phone" TEXT;
