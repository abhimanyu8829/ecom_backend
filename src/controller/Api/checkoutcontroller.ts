import { Request, Response, NextFunction } from "express";
import {
  successResponse,
  errorResponse,
} from "../../middleware/errorhandler/responseHandler";
import { AppDataSource } from "../../data-source";
import { User } from "../../../src/entity/User";
import { Cart } from "../../../src/entity/Cart";
import { UserAddress } from "../../../src/entity/UserAddress";
import { ExReq } from "../../types/auth";
import { UserOrder } from "../../entity/Userorder";
import { UserOrderItem } from "../../entity/UserOrderItem";
import { userOrderRepository } from "../../Repository";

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
      throw { message: "Cart details not found!", statusCode: 404 };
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

    if (!order_id) {
      throw {
        message: "Order Id is required",
        statusCode: 400,
      };
    }

    const order = await userOrderRepository.findOne({
      where: {
        id: order_id,
        user: {
          id: user.id,
        },
      },
    });

    if (!order) {
      throw {
        message: "Order Not Found",
        statusCode: 404,
      };
    }

    if (!address_id) {
      const {
        city,
        country,
        landmark,
        state,
        street,
        street1,
        street2,
        zipcode,
      } = req.body;

      if (!city || !country || !landmark || !state || !street || !zipcode) {
        return res.status(400).json({
          message: "Please Fill All Address Details.",
          success: false,
        });
      }

      let userAddress = new UserAddress();
      userAddress.city = city;
      userAddress.country = country;
      userAddress.landmark = landmark;
      userAddress.state = state;
      userAddress.street = street;
      userAddress.street1 = street1 ?? null;
      userAddress.street2 = street2 ?? null;
      userAddress.user = req.user;
      userAddress.zipcode = zipcode;

      userAddress = await userAddressRep.save(userAddress);
      await userOrderRepository.update(order.id, {
        userAddress,
      });

      return res.status(200).json({
        success: true,
        message: "Order Place Successfuly, Create a payment now.",
        data: {
          order_id,
          total_amount: order.totalAmount,
        },
      });
    }

    const address = await userAddressRep.findOne({
      where: { id: address_id, user: { id: user.id } },
    });

    if (!address) {
      return res.status(404).json(errorResponse({}, 404, "Address not found"));
    }

    await userOrderRepository.update(order.id, {
      userAddress: address,
    });

    res.status(200).json({
      success: true,
      message: "Order Place Successfuly, Create a payment now.",
      data: {
        order_id,
        total_amount: order.totalAmount,
      },
    });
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

export const createUserAddress = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = req.user; // Assuming user is authenticated and set in req.user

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

    let userAddress = new UserAddress();
    userAddress.user = user;
    userAddress.landmark = landmark;
    userAddress.zipcode = zipcode;
    userAddress.street = street;
    userAddress.street1 = street1;
    userAddress.street2 = street2;
    userAddress.city = city;
    userAddress.state = state;
    userAddress.country = country;

    userAddress = await userAddressRep.save(userAddress);

    res
      .status(201)
      .json(
        successResponse(userAddress, "User address created successfully", 201)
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

export const deleteUserAddress = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const address = await userAddressRep.findOne({
      where: { id: parseInt(id), user: { id: req.user.id } },
    });

    if (!address) {
      return res.status(404).json(errorResponse({}, 404, "Address not found"));
    }

    await userAddressRep.delete(id);

    res
      .status(200)
      .json(successResponse({}, "User address deleted successfully", 200));
  } catch (err: any) {
    next(err);
  }
};
