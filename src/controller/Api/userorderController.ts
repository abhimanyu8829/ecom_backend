import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../../data-source";
import { UserOrder } from "../../entity/Userorder";
import {
  successResponse,
  errorResponse,
} from "../../middleware/errorhandler/responseHandler";
import { ExReq } from "../../types/auth";

const userOrderRep = AppDataSource.getRepository(UserOrder);

// Fetch all orders for an authenticated user
export const getAllOrders = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = req.user; // Assuming user is authenticated and set in req.user

    const orders = await userOrderRep.find({
      where: { user: { id: user.id } },
      relations: ["user", "userAddress", "userTransaction"], // Include related entities
    });

    if (!orders.length) {
      return res.status(404).json(errorResponse({}, 404, "No orders found"));
    }

    res
      .status(200)
      .json(successResponse(orders, "Orders fetched successfully", 200));
  } catch (err: any) {
    console.error("Error fetching orders:", err);
    next(err);
  }
};

// Fetch a specific order by ID
export const getOrderById = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const user = req.user; // Assuming user is authenticated and set in req.user

    const order = await userOrderRep.findOne({
      where: { id: parseInt(id), user: { id: user.id } },
      relations: ["user", "userAddress", "userTransaction"], // Include related entities
    });

    if (!order) {
      return res.status(404).json(errorResponse({}, 404, "Order not found"));
    }

    res
      .status(200)
      .json(successResponse(order, "Order fetched successfully", 200));
  } catch (err: any) {
    console.error("Error fetching order by ID:", err);
    next(err);
  }
};
