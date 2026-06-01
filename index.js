const express = require("express");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.get("/", (req, res) => {
  res.send("API IS WORKING FOR FINAL PROJECT");
});

// GET => /product => Get all products
app.get("/products", async (req, res) => {
  try {
    // data from frontend

    // db logic
    const productData = await prisma.products.findMany();

    // data to frontend
    res
      .status(200)
      .json({ message: "FETCHED SUCCESSFULLY", data: productData });
  } catch (error) {
    res
      .status(500)
      .json({ message: "INTERNAL SERVER ERROR", error: error.message });
  }
});

// GET => /products/:product_id => GET PRODUCT DATA BY ID
app.get("/products/:product_id", async (req, res) => {
  try {
    // data form frontend
    const { product_id } = req.params;

    // db logic
    const productDetailData = await prisma.products.findUnique({
      where: {
        product_id: product_id,
      },
    });

    // data to frontend
    res.status(200).json({message:"DATA FETCHED", data: productDetailData})

  } catch (error) {
    req
      .status(500)
      .json({ message: "INTERNAL SERVER ERROR", error: error.message });
  }
});

const PORT = 8000;
app.listen(PORT, () => {
  console.log("API IS WORKING...");
});
