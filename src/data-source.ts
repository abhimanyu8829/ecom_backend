import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entity/User";
import { UserAddress } from "./entity/UserAddress";
import { Product } from "./entity/Product";
import { Cart } from "./entity/Cart";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "",
  database: "sql_ecommerce",
  synchronize: true,
  logging: false,
  entities: [User, UserAddress, Product, Cart],
  migrations: [],
  subscribers: [],
});
