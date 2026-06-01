const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const products = [
    {
      product_title: "iPhone 15",
      product_desription: "Apple iPhone 15 with A16 Bionic chip",
      product_price: "799",
      product_discountPercentage: "10",
      product_rating: "4.8",
      product_brand: "Apple",
      product_tags: ["smartphone", "apple", "electronics"],
      product_images: [
        "https://example.com/iphone15-1.jpg",
        "https://example.com/iphone15-2.jpg",
      ],
      product_thumbnail: "https://example.com/iphone15-thumb.jpg",
    },
    {
      product_title: "Samsung Galaxy S24",
      product_desription: "Samsung flagship smartphone",
      product_price: "899",
      product_discountPercentage: "12",
      product_rating: "4.7",
      product_brand: "Samsung",
      product_tags: ["smartphone", "android", "electronics"],
      product_images: [
        "https://example.com/s24-1.jpg",
        "https://example.com/s24-2.jpg",
      ],
      product_thumbnail: "https://example.com/s24-thumb.jpg",
    },
    {
      product_title: "MacBook Air M3",
      product_desription: "Apple laptop powered by M3 chip",
      product_price: "1199",
      product_discountPercentage: "8",
      product_rating: "4.9",
      product_brand: "Apple",
      product_tags: ["laptop", "apple", "computer"],
      product_images: [
        "https://example.com/macbook-1.jpg",
        "https://example.com/macbook-2.jpg",
      ],
      product_thumbnail: "https://example.com/macbook-thumb.jpg",
    },
    {
      product_title: "Dell XPS 15",
      product_desription: "Premium Windows laptop",
      product_price: "1499",
      product_discountPercentage: "15",
      product_rating: "4.6",
      product_brand: "Dell",
      product_tags: ["laptop", "windows", "computer"],
      product_images: [
        "https://example.com/xps15-1.jpg",
        "https://example.com/xps15-2.jpg",
      ],
      product_thumbnail: "https://example.com/xps15-thumb.jpg",
    },
    {
      product_title: "Sony WH-1000XM5",
      product_desription: "Wireless noise-cancelling headphones",
      product_price: "399",
      product_discountPercentage: "20",
      product_rating: "4.8",
      product_brand: "Sony",
      product_tags: ["audio", "headphones", "wireless"],
      product_images: [
        "https://example.com/sony-1.jpg",
        "https://example.com/sony-2.jpg",
      ],
      product_thumbnail: "https://example.com/sony-thumb.jpg",
    },
    {
      product_title: "Apple Watch Series 9",
      product_desription: "Smartwatch with fitness tracking",
      product_price: "429",
      product_discountPercentage: "5",
      product_rating: "4.7",
      product_brand: "Apple",
      product_tags: ["watch", "fitness", "wearable"],
      product_images: [
        "https://example.com/watch-1.jpg",
        "https://example.com/watch-2.jpg",
      ],
      product_thumbnail: "https://example.com/watch-thumb.jpg",
    },
    {
      product_title: "Nike Air Max 270",
      product_desription: "Comfortable running shoes",
      product_price: "150",
      product_discountPercentage: "18",
      product_rating: "4.5",
      product_brand: "Nike",
      product_tags: ["shoes", "sports", "fashion"],
      product_images: [
        "https://example.com/nike-1.jpg",
        "https://example.com/nike-2.jpg",
      ],
      product_thumbnail: "https://example.com/nike-thumb.jpg",
    },
    {
      product_title: "Adidas Ultraboost",
      product_desription: "Premium running shoes",
      product_price: "180",
      product_discountPercentage: "22",
      product_rating: "4.6",
      product_brand: "Adidas",
      product_tags: ["shoes", "running", "sports"],
      product_images: [
        "https://example.com/adidas-1.jpg",
        "https://example.com/adidas-2.jpg",
      ],
      product_thumbnail: "https://example.com/adidas-thumb.jpg",
    },
    {
      product_title: "Canon EOS R10",
      product_desription: "Mirrorless camera for photography",
      product_price: "999",
      product_discountPercentage: "10",
      product_rating: "4.7",
      product_brand: "Canon",
      product_tags: ["camera", "photography", "electronics"],
      product_images: [
        "https://example.com/canon-1.jpg",
        "https://example.com/canon-2.jpg",
      ],
      product_thumbnail: "https://example.com/canon-thumb.jpg",
    },
    {
      product_title: "PlayStation 5",
      product_desription: "Next-generation gaming console",
      product_price: "499",
      product_discountPercentage: "7",
      product_rating: "4.9",
      product_brand: "Sony",
      product_tags: ["gaming", "console", "entertainment"],
      product_images: [
        "https://example.com/ps5-1.jpg",
        "https://example.com/ps5-2.jpg",
      ],
      product_thumbnail: "https://example.com/ps5-thumb.jpg",
    },
  ];

  await prisma.products.createMany({
    data: products,
  });

  console.log("✅ 10 Products Seeded Successfully");
}

main()
  .catch((e) => {
    console.error("❌ Seeding Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });