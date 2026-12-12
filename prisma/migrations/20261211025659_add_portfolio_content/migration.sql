-- CreateTable
CREATE TABLE "PortfolioContent" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'main',
    "payload" TEXT NOT NULL,
    "updatedAt" DATETIME NOT NULL
);
