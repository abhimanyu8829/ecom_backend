import { Request, Response, NextFunction } from "express";
import {
  successResponse,
  errorResponse,
} from "../../middleware/errorhandler/responseHandler";
import { AppDataSource } from "../../data-source";
import { UserTransaction } from "../../entity/UserTransaction";
import { UserOrder } from "../../entity/Userorder";
import { ExReq } from "../../types/auth";
import { paymentupload } from "../../../src/routes/api/uploads/paymentRoute"; // Corrected import path for uploadFile
import { fileURLToPath } from "url";
import { FILE } from "dns";

const userTransactionRep = AppDataSource.getRepository(UserTransaction);
const userOrderRep = AppDataSource.getRepository(UserOrder);

export const createTransaction = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userOrder_id, totalAmount, netAmount, utrNumber, paymentStatus } =
      req.body;
    const user = req.user; // Assuming user is authenticated and set in req.user

    const userOrder = await userOrderRep.findOne({
      where: { id: userOrder_id },
    });
    if (!userOrder) {
      return res
        .status(404)
        .json(errorResponse({}, 404, "User order not found"));
    }

    const transaction = new UserTransaction();
    transaction.userOrder = userOrder;
    transaction.user = user;
    transaction.totalAmount = totalAmount;
    transaction.netAmount = netAmount;
    transaction.utrNumber = utrNumber;
    transaction.paymentStatus = paymentStatus;

    await userTransactionRep.save(transaction);

    res
      .status(200)
      .json(
        successResponse(transaction, "Transaction created successfully", 200)
      );
  } catch (err: any) {
    next(err);
  }
};

export const uploadScreenshot = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const file = req.file as Express.Multer.File; // Explicitly typing req.file

    if (!file) {
      return res
        .status(400)
        .json(errorResponse({}, 404, "User order not found"));
    }

    const transaction = await userTransactionRep.findOne({
      where: { id: parseInt(id) },
    });
    if (!transaction) {
      return res
        .status(404)
        .json(errorResponse({}, 404, "User order not found"));
    }

    // Assuming this function processes the upload and returns the file path

    transaction.image = req.files[0].filePath;

    await userTransactionRep.save(transaction);

    res
      .status(200)
      .json(
        successResponse(
          transaction,
          "Payment status uploaded successfully",
          200
        )
      );
  } catch (err: any) {
    next(err);
  }
};

export const updatePaymentStatus = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { paymentStatus } = req.body;

    const transaction = await userTransactionRep.findOne({
      where: { id: parseInt(id) },
    });
    if (!transaction) {
      return res
        .status(404)
        .json(errorResponse({}, 404, "User order not found"));
    }

    transaction.paymentStatus = paymentStatus;

    await userTransactionRep.save(transaction);

    res
      .status(200)
      .json(
        successResponse(transaction, "Payment status updated successfully", 200)
      );
  } catch (err: any) {
    next(err);
  }
};
