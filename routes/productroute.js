import express from "express";
import multer from "multer";
import {
  Addproduct,
  listproduct,
  Delproduct,
} from "../controller/productcontroller.js";

const productRouter = express.Router();

/* Multer config */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* Routes */
productRouter.post("/add", upload.single("image"), Addproduct);
productRouter.get("/list", listproduct);
productRouter.delete("/del/:id", Delproduct);

export default productRouter;
