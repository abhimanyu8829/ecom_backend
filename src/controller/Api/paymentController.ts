import { Request, Response, NextFunction } from "express";
import {
  successResponse,
  errorResponse,
} from "../../middleware/errorhandler/responseHandler";
import { AppDataSource } from "../../data-source";
import { UserTransaction } from "../../entity/UserTransaction";
import { UserOrder } from "../../entity/Userorder";
import { ExReq } from "../../types/auth";
import {
  userOrderRepository,
  userTransactionRepository,
} from "../../Repository";

export const createTransaction = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const { user_order_id } = req.body;
    const user = req.user; // Assuming user is authenticated and set in req.user

    const userOrder = await userOrderRepository.findOne({
      where: { id: user_order_id },
    });
    if (!userOrder) {
      return res
        .status(404)
        .json(errorResponse({}, 404, "User order not found"));
    }

    const transaction = new UserTransaction();
    transaction.userOrder = userOrder;
    transaction.user = user;
    transaction.totalAmount = userOrder.totalAmount;
    transaction.netAmount = userOrder.totalAmount;
    transaction.paymentStatus = "pending";

    await userTransactionRepository.save(transaction);

    const qr_code = `https://quickchart.io/qr?text=upi://pay?pa=example@okhdfc%26pn=Bharat%20Cloud%26am=${
      transaction.netAmount
    }%26cu=INR%26aid=${btoa(String(transaction.id))}`;

    res.status(200).json(
      successResponse(
        {
          transaction,
          upi_id: "example@okhdfc",
          qr_code,
        },
        "Transaction created successfully",
        200
      )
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
    const { utrNumber } = req.body;

    if (!utrNumber) {
      return res
        .status(400)
        .json(errorResponse({}, 400, "UTR number does not fill"));
    }

    if (String(utrNumber).length !== 12) {
      return res.status(400).json(errorResponse({}, 400, "Invalid Utr Number"));
    }

    if (!file) {
      console.log(file, req.files);
      return res
        .status(400)
        .json(errorResponse({}, 400, "User order not found"));
    }

    const transaction = await userTransactionRepository.findOne({
      where: { id: parseInt(id) },
    });

    if (!transaction) {
      return res
        .status(404)
        .json(errorResponse({}, 404, "User order not found"));
    }

    transaction.image = file.path;
    transaction.utrNumber = utrNumber;
    await userTransactionRepository.save(transaction);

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

    const transaction = await userTransactionRepository.findOne({
      where: { id: parseInt(id) },
    });
    if (!transaction) {
      return res
        .status(404)
        .json(errorResponse({}, 404, "User order not found"));
    }

    transaction.paymentStatus = paymentStatus;

    await userTransactionRepository.save(transaction);

    res
      .status(200)
      .json(
        successResponse(transaction, "Payment status updated successfully", 200)
      );
  } catch (err: any) {
    next(err);
  }
};
