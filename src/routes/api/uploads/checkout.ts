import { Router } from "express";
import {
  getCheckoutDetails,
  placeOrder,
} from "../../../controller/Api/checkoutcontroller";

const checkoutRoutes = Router();

checkoutRoutes.post("/", getCheckoutDetails);

checkoutRoutes.post("/place-order", placeOrder);

export default checkoutRoutes;
