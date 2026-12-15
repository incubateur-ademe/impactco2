-- CreateTable
CREATE TABLE "actions" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "icon" TEXT NOT NULL,
    "thematique" TEXT NOT NULL,
    "tools" TEXT[],
    "top_tools" TEXT[],
    "top_equivalents" TEXT[],
    "linked_equivalents" TEXT[],
    "fr_title" TEXT NOT NULL,
    "fr_description" TEXT NOT NULL,
    "fr_understanding" TEXT NOT NULL,
    "fr_action" TEXT NOT NULL,
    "fr_benefits" TEXT NOT NULL,
    "fr_also" TEXT NOT NULL,
    "en_title" TEXT NOT NULL,
    "en_description" TEXT NOT NULL,
    "en_understanding" TEXT NOT NULL,
    "en_action" TEXT NOT NULL,
    "en_benefits" TEXT NOT NULL,
    "en_also" TEXT NOT NULL,

    CONSTRAINT "actions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "actions_slug_key" ON "actions"("slug");
