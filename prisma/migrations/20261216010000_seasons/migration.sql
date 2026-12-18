-- Datas comemorativas (Páscoa, Natal...): agendamento, textos e produtos da seção
-- especial, e a data ligada à mão no painel (/admin).

-- CreateTable
CREATE TABLE "seasons" (
    "slug" TEXT NOT NULL,
    "starts_at" TIMESTAMP(3),
    "ends_at" TIMESTAMP(3),
    "title" TEXT,
    "description" TEXT,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "seasons_pkey" PRIMARY KEY ("slug"),
    -- Agenda completa ou vazia, e o fim depois do começo.
    CONSTRAINT "seasons_agenda_check" CHECK (
        ("starts_at" IS NULL AND "ends_at" IS NULL)
        OR ("starts_at" IS NOT NULL AND "ends_at" IS NOT NULL AND "ends_at" > "starts_at")
    )
);

-- CreateTable
CREATE TABLE "season_products" (
    "season_slug" TEXT NOT NULL,
    "product_id" INTEGER NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "season_products_pkey" PRIMARY KEY ("season_slug","product_id")
);

-- CreateTable
CREATE TABLE "store_settings" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "manual_season" TEXT,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "store_settings_pkey" PRIMARY KEY ("id"),
    -- Uma linha só.
    CONSTRAINT "store_settings_single_row" CHECK ("id" = 1)
);

-- CreateIndex
CREATE INDEX "season_products_product_id_idx" ON "season_products"("product_id");

-- AddForeignKey
ALTER TABLE "season_products" ADD CONSTRAINT "season_products_season_slug_fkey" FOREIGN KEY ("season_slug") REFERENCES "seasons"("slug") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "season_products" ADD CONSTRAINT "season_products_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- O Supabase expõe o schema "public" pela Data API com a chave pública. Sem
-- políticas, ninguém lê nem escreve por ela; o site usa o Prisma (dono das tabelas).
ALTER TABLE "seasons" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "season_products" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "store_settings" ENABLE ROW LEVEL SECURITY;
