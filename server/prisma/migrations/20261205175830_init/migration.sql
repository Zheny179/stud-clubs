-- CreateTable
CREATE TABLE "settings_project" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "build_version" TEXT NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "settings_project_pkey" PRIMARY KEY ("id")
);
