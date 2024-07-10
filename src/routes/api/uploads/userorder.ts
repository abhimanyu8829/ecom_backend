// src/routes/orderRoutes.ts
import express = require("express");

import {
  getAllOrders,
  getOrderById,
} from "../../../controller/Api/userorderController";

const userOrderRoutes = express.Router();

userOrderRoutes.get("/orderdetails", getAllOrders);

userOrderRoutes.get("/orderdetails/:id", getOrderById);

export default userOrderRoutes;
