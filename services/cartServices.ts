import { Request } from "express";
import Cart from "../../ECom/src/entity/Cart";
import { AppDataSource } from "../src/data-source";

const cartRep = AppDataSource.getRepository(Cart);

export const findAllCart = (id: number) => {
  return cartRep.findBy({ id });
};
