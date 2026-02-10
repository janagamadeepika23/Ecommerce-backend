import productmodel from "../models/productmodel.js";
import fs from "fs";
import path from "path";

/* ADD PRODUCT */
export const Addproduct = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    const { company, model, price, brand, description, category } = req.body;

    const product = new productmodel({
      company,
      model,
      price,
      brand,
      description,
      category,
      image: req.file.filename,
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: "Product added successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error saving product",
    });
  }
};

/* DELETE PRODUCT */
export const Delproduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await productmodel.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // delete image from uploads folder
    const imagePath = path.join("uploads", product.image);
    fs.unlink(imagePath, (err) => {
      if (err) console.log("Image delete error:", err);
    });

    await productmodel.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Product removed successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error deleting product",
    });
  }
};

/* LIST PRODUCTS */
export const listproduct = async (req, res) => {
  try {
    const products = await productmodel.find({});
    res.json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching products",
    });
  }
};
