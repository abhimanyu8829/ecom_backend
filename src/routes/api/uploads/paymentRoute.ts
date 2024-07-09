import multer = require("multer");
import { Router } from "express";
import {
  createTransaction,
  uploadScreenshot,
  updatePaymentStatus,
} from "../../../../src/controller/Api/paymentController";
import { paymentupload } from "../../../routes/api/uploads/Payments"; // Adjust the path if needed

const router = Router();

router.post("/transaction", createTransaction);
router.post(
  "/transaction/upload/:id",
  paymentupload.single("file"),
  uploadScreenshot
);
router.put("/transaction/status/:id", updatePaymentStatus);

export default router;
