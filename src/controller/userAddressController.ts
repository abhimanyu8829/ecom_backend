import { Router } from "express";
import {
  getUserAddresses,
  updateUserAddress,
} from "../../controllers/userAddressController";

const addressRoutes = Router();

addressRoutes.get("/", getUserAddresses); // Fetch all user addresses
addressRoutes.put("/:id", updateUserAddress); // Update a specific user address by ID

export default addressRoutes;
