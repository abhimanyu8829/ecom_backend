import { Router } from "express";
import {
  addCart,
  deleteCart,
  getCart,
  updateCart,
} from "../../controller/cartController";

const cartRoutes = Router();

cartRoutes.get("/", getCart);
cartRoutes.post("/add", addCart);
cartRoutes.put("/update/:id", updateCart);
cartRoutes.delete("/remove/:id", deleteCart);

export default cartRoutes;
