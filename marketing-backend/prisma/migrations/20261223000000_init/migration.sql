-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "BudgetBand" AS ENUM ('Low', 'Medium', 'High');

-- CreateEnum
CREATE TYPE "PlanStatus" AS ENUM ('Draft', 'Completed', 'Editing');

-- CreateEnum
CREATE TYPE "ChannelCategory" AS ENUM ('organic', 'paid', 'retention', 'brand');

-- CreateTable
CREATE TABLE "marketing_plans" (
    "id" TEXT NOT NULL,
    "founder_id" TEXT,
    "vision" TEXT NOT NULL,
    "mission" TEXT NOT NULL,
    "age_range" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "income_level" TEXT NOT NULL,
    "selected_problems" TEXT[],
    "selected_platforms" TEXT[],
    "monthly_budget" INTEGER NOT NULL,
    "budget_band" "BudgetBand" NOT NULL,
    "status" "PlanStatus" NOT NULL DEFAULT 'Draft',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "marketing_plans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "plan_channels" (
    "id" TEXT NOT NULL,
    "plan_id" TEXT NOT NULL,
    "channel_key" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" "ChannelCategory" NOT NULL DEFAULT 'organic',
    "description" TEXT NOT NULL DEFAULT '',
    "allocated_amount" INTEGER NOT NULL DEFAULT 0,
    "share_percent" INTEGER NOT NULL DEFAULT 0,
    "setup_completed" BOOLEAN NOT NULL DEFAULT false,
    "setup_progress" JSONB NOT NULL DEFAULT '{}',
    "is_recommended" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "plan_channels_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "action_tasks" (
    "id" TEXT NOT NULL,
    "plan_id" TEXT NOT NULL,
    "channel_key" TEXT NOT NULL,
    "week_index" INTEGER NOT NULL,
    "day_index" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "budget" INTEGER NOT NULL DEFAULT 0,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "action_tasks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "service_providers" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "tagline" TEXT NOT NULL,
    "initials" TEXT NOT NULL,
    "logo_bg" TEXT NOT NULL,
    "categories" TEXT[],
    "business_types" TEXT[],
    "about" TEXT NOT NULL,
    "services" JSONB NOT NULL,
    "contacts" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "service_providers_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "marketing_plans_founder_id_idx" ON "marketing_plans"("founder_id");

-- CreateIndex
CREATE INDEX "plan_channels_plan_id_idx" ON "plan_channels"("plan_id");

-- CreateIndex
CREATE UNIQUE INDEX "plan_channels_plan_id_channel_key_key" ON "plan_channels"("plan_id", "channel_key");

-- CreateIndex
CREATE INDEX "action_tasks_plan_id_idx" ON "action_tasks"("plan_id");

-- CreateIndex
CREATE INDEX "service_providers_categories_idx" ON "service_providers" USING GIN ("categories");

-- CreateIndex
CREATE INDEX "service_providers_business_types_idx" ON "service_providers" USING GIN ("business_types");

-- AddForeignKey
ALTER TABLE "plan_channels" ADD CONSTRAINT "plan_channels_plan_id_fkey" FOREIGN KEY ("plan_id") REFERENCES "marketing_plans"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "action_tasks" ADD CONSTRAINT "action_tasks_plan_id_fkey" FOREIGN KEY ("plan_id") REFERENCES "marketing_plans"("id") ON DELETE CASCADE ON UPDATE CASCADE;

