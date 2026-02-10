import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import productRouter from "./routes/productroute.js";
import userRouter from "./routes/userroute.js";
import cartRouter from "./routes/cartroute.js";
import "dotenv/config";
import orderRouter from "./routes/orderroute.js";

const app = express();
const port = process.env.PORT || 4000;

/* =====================
   MIDDLEWARE
===================== */
app.use(express.json());

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

/* =====================
   STATIC FILES
===================== */
app.use("/images", express.static("uploads"));

/* =====================
   DATABASE
===================== */
connectDB();

/* =====================
   ROUTES
===================== */
app.use("/api/product", productRouter);
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/orders",orderRouter)

app.get("/", (req, res) => {
  res.send("Server running successfully");
});

app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});
