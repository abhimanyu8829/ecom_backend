import { Request, Response, NextFunction } from "express";
import { successResponse } from "../middleware/errorhandler/responseHandler";
import { IError } from "../../types";
import { ExReq } from "../types/auth";
import { AppDataSource } from "../data-source";
import Cart from "../entity/Cart";
import { Product } from "../entity/Product";
const cartRep = AppDataSource.getRepository(Cart);

export const getCart: any = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const cart = await cartRep.find({
      where: {
        user: {
          id: req.user.id,
        },
      },
      relations: {
        product: true,
      },
    });
    if (!cart) {
      const err: IError = new Error("cart not found!");
      err.statusCode = 404;
      throw err;
    }

    res.status(201).json(successResponse(cart, "success", 200));
  } catch (err: any) {
    next(err);
  }
};

export const deleteCart: any = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    await cartRep.delete(id);
    res.status(201).json(successResponse(null, "Item removed", 200));
  } catch (err: any) {
    next(err);
  }
};

export const addCart: any = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id, qty } = req.body;

    const product = await AppDataSource.getRepository(Product).findOneBy({
      id,
    });

    if (!product) {
      return res.status(404).send({
        success: false,
        message: "Invalid Product",
      });
    }

    const existingCart = await cartRep.findOneBy({
      user: req.user,
      product: product,
    });

    if (existingCart) {
      existingCart.quantity += parseInt(qty);
      await cartRep.save(existingCart);
      return res.status(201).json(successResponse(null, "Cart updated", 200));
    }

    const cart = new Cart();
    cart.product = product;
    cart.user = req.user;
    cart.quantity = parseInt(qty);
    await cartRep.save(cart);

    res.status(201).json(successResponse(null, "Item added to cart", 200));
  } catch (err: any) {
    next(err);
  }
};

export const updateCart: any = async (
  req: ExReq,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { qty } = req.body;

    const product = await AppDataSource.getRepository(Product).findOneBy({
      id: parseInt(id),
    });

    if (!product) {
      return res.status(402).send({
        success: false,
        message: "Invalid Product",
      });
    }

    const cart = await cartRep.findOneBy({ id: req.user.id, product: product });
    if (!cart) {
      const err: IError = new Error("Cart item not found!");
      err.statusCode = 404;
      throw err;
    }

    cart.quantity = parseInt(qty);
    await cartRep.save(cart);

    res.status(201).json(successResponse(cart, "Cart updated", 200));
  } catch (err: any) {
    next(err);
  }
};
