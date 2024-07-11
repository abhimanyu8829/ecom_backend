import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entity/User";
import { UserAddress } from "./entity/UserAddress";
import { Product } from "./entity/Product";
import { Cart } from "./entity/Cart";
import { UserOrder } from "./entity/Userorder";
import { UserOrderItem } from "./entity/UserOrderItem";
import { UserTransaction } from "./entity/UserTransaction";
import { config } from "dotenv";

config();

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST ?? "localhost",
  port: 3306,
  username: process.env.DB_USER ?? "",
  password: process.env.DB_PASSWORD ?? "",
  database: process.env.DB_NAME ?? "sql_ecommerce",
  synchronize: true,
  logging: false,
  entities: [
    User,
    UserAddress,
    Product,
    Cart,
    UserOrder,
    UserOrderItem,
    UserTransaction,
  ],
  migrations: [],
  subscribers: [],
});
