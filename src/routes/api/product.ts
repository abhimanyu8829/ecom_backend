import { Router } from "express";
import {
  getAllProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../../../src/controller/Api/productController";
import { upload } from "../../../src/routes/api/uploads/upload";

const productRoutes = Router();

productRoutes.get("/", getAllProducts);
productRoutes.get("/:id", getProductById);
productRoutes.post("/", upload.array("images", 10), addProduct);

productRoutes.put("/update/:id", upload.array("images", 10), updateProduct);
productRoutes.delete("/remove/:id", deleteProduct);

export default productRoutes;
