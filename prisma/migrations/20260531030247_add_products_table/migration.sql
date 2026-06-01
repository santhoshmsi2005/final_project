-- CreateTable
CREATE TABLE "Products" (
    "product_id" TEXT NOT NULL,
    "product_title" TEXT NOT NULL,
    "product_desription" TEXT NOT NULL,
    "product_price" TEXT NOT NULL,
    "product_discountPercentage" TEXT NOT NULL,
    "product_rating" TEXT NOT NULL,
    "product_brand" TEXT NOT NULL,
    "product_tags" TEXT[],
    "product_images" TEXT[],
    "product_thumbnail" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Products_product_id_key" ON "Products"("product_id");
