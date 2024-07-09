import { AppDataSource } from "../data-source";
import Cart from "../entity/Cart";
import User from "../entity/User";
import { UserAddress } from "../entity/UserAddress";
import { UserOrder } from "../entity/Userorder";
import { UserOrderItem } from "../entity/UserOrderItem";
import { UserTransaction } from "../entity/UserTransaction";

export const userRepository = AppDataSource.getRepository(User);
export const userOrderRepository = AppDataSource.getRepository(UserOrder);
export const userOrderItemRepository =
  AppDataSource.getRepository(UserOrderItem);
export const userAdressRepository = AppDataSource.getRepository(UserAddress);
export const userTransactionRepository =
  AppDataSource.getRepository(UserTransaction);
export const cartRepository = AppDataSource.getRepository(Cart);
