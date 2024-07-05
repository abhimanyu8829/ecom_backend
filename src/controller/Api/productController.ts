import { Request, Response, NextFunction } from "express";
import { successResponse } from "../../middleware/errorhandler/responseHandler";
import { IError } from "../../../types";
import { AppDataSource } from "../../data-source";
import { Product } from "../../../src/entity/Product";

const productRep = AppDataSource.getRepository(Product);

export const getAllProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const products = await productRep.find();
    res.status(200).json(successResponse(products, "success", 200));
  } catch (err: any) {
    next(err);
  }
};

export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const product = await productRep.findOneBy({ id: parseInt(id) });

    if (!product) {
      return res.status(404).send({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json(successResponse(product, "success", 200));
  } catch (err: any) {
    next(err);
  }
};

export const addProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, price, discountedPrice, description, short_description } =
      req.body;

    const imageUrl = Array.isArray(req.files)
      ? (req.files as Express.Multer.File[]).map((file) => file.path)
      : [];

    const product = new Product();
    product.name = name;
    product.price = price;
    product.discountedPrice = discountedPrice;
    product.imageUrl = imageUrl;
    product.description = description;
    product.short_description = short_description;

    await productRep.save(product);

    res.status(201).json(successResponse(product, "Product added", 201));
  } catch (err: any) {
    next(err);
  }
};

export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { name, price, discountedPrice, description, short_description } =
      req.body;

    const product = await productRep.findOneBy({ id: parseInt(id) });

    if (!product) {
      const err: IError = new Error("Product not found!");
      err.statusCode = 404;
      throw err;
    }

    console.log(req.files);
    const imageUrl =
      Array.isArray(req.files) && req.files.length > 0
        ? (req.files as Express.Multer.File[]).map((file) => file.path)
        : product.imageUrl;

    product.name = name ?? product.name;
    product.price = price ?? product.price;
    product.discountedPrice = discountedPrice ?? product.discountedPrice;
    product.imageUrl = imageUrl;
    product.description = description ?? product.description;
    product.short_description = short_description ?? product.short_description;

    await productRep.save(product);

    res.status(200).json(successResponse(product, "Product updated", 200));
  } catch (err: any) {
    next(err);
  }
};

export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    await productRep.delete({ id: parseInt(id) });
    res.status(200).json(successResponse(null, "Product deleted", 200));
  } catch (err: any) {
    next(err);
  }
};
