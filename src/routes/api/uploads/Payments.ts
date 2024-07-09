import express = require("express");
import {
  createTransaction,
  uploadScreenshot,
  updatePaymentStatus,
} from "../../../controller/Api/paymentController";
import { paymentupload } from "../../api/uploads/paymentRoute"; // Adjust the import path as needed

const router = express.Router();

// Routes
router.post("/transaction", createTransaction);
router.post(
  "/transaction/upload/:id",
  paymentupload.single("file"),
  uploadScreenshot
);
router.put("/transaction/:id", updatePaymentStatus);

export default router;
