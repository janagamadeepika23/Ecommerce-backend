import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    console.log("MONGO_URL =", process.env.MONGO_URL); 

    await mongoose.connect(process.env.MONGO_URL);
    console.log(" Database connected");
  } catch (error) {
    console.error(" DB connection failed:", error.message);
    process.exit(1);
  }
};

