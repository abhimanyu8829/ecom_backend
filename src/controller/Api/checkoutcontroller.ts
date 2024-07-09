import { Request, Response, NextFunction } from "express";
import { successResponse } from "../../middleware/errorhandler/responseHandler";
import { IError } from "../../../types";
import { AppDataSource } from "../../data-source";
import { Cart } from "../../../src/entity/Cart";
import { UserAddress } from "../../../src/entity/UserAddress";
import { User } from "../../../src/entity/User";
import { ExReq } from "../../types/auth";
import { UserOrder } from "../../entity/Userorder";
import { UserOrderItem } from "../../entity/UserOrderItem";

const cartRep = AppDataSource.getRepository(Cart);
const userAddressRep = AppDataSource.getRepository(UserAddress);

export const getCheckoutDetails = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = req.user; // Assuming user is authenticated and set in req.user

    const carts = await cartRep.find({
      where: { user: { id: user.id } },
      relations: ["product"],
    });

    if (!carts.length) {
      const err: IError = new Error("Cart details not found!");
      err.statusCode = 404;
      throw err;
    }

    AppDataSource.transaction(async (entityManager) => {
      let order = new UserOrder();
      order.user = req.user;
      order.totalAmount = carts.reduce(
        (acc, cart) => acc + cart.product.discountedPrice * cart.quantity,
        0
      );

      order = await entityManager.save(order);

      const orderItems = [];

      for (const cart of carts) {
        const orderItem = new UserOrderItem();

        orderItem.userOrder = order;
        orderItem.product = cart.product;
        orderItem.qty = cart.quantity;
        orderItem.price = cart.product.discountedPrice;
        orderItem.totalPrice = cart.quantity * cart.product.discountedPrice;

        orderItems.push(orderItem);
      }

      await entityManager.save(orderItems);

      await entityManager.delete(
        Cart,
        carts.map((c) => c.id)
      );

      const userAddress = await entityManager.findOne(UserAddress, {
        where: {
          user: {
            id: user.id,
          },
        },
      });

      return res.status(200).json(
        successResponse(
          {
            order,
            userAddress,
          },
          "Checkout details fetched successfully",
          200
        )
      );
    });
  } catch (err: any) {
    next(err);
  }
};

export const placeOrder = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = req.user as User; // Assuming user is authenticated and set in req.user

    const { address_id, order_id } = req.body;

    if (!address_id) {
      const addresses = await userAddressRep.find({
        where: { user: { id: user.id } },
      });

      return res.status(400).json({
        success: false,
        message: "Address ID is required to place the order",
        addresses,
      });
    }

    res.status(200).json(successResponse({}, "Order placed successfully", 200));
  } catch (err: any) {
    next(err);
  }
};

export const getUserAddresses = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = req.user; // Assuming user is authenticated and set in req.user

    const addresses = await userAddressRep.find({
      where: { user: { id: user.id } },
    });

    res
      .status(200)
      .json(
        successResponse(addresses, "User addresses fetched successfully", 200)
      );
  } catch (err: any) {
    next(err);
  }
};

export const updateUserAddress = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const {
      landmark,
      zipcode,
      street,
      street1,
      street2,
      city,
      state,
      country,
    } = req.body;

    const address = await userAddressRep.findOne({
      where: { id: parseInt(id), user: { id: req.user.id } },
    });

    if (!address) {
      throw { message: "User address not found", statusCode: 404 };
    }

    address.landmark = landmark ?? address.landmark;
    address.zipcode = zipcode ?? address.zipcode;
    address.street = street ?? address.street;
    address.street1 = street1 ?? address.street1;
    address.street2 = street2 ?? address.street2;
    address.city = city ?? address.city;
    address.state = state ?? address.state;
    address.country = country ?? address.country;

    await userAddressRep.save(address);

    res
      .status(200)
      .json(successResponse(address, "User address updated successfully", 200));
  } catch (err: any) {
    next(err);
  }
};
