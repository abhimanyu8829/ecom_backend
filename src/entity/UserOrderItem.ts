import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  AfterLoad,
} from "typeorm";
import { UserOrder } from "./Userorder";
import { Product } from "./Product";

@Entity()
export class UserOrderItem {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserOrder, (userOrder) => userOrder)
  userOrder: UserOrder;

  @ManyToOne(() => Product, (product) => product)
  product: Product;

  @Column("integer")
  qty: number;

  @Column("float")
  price: number;

  @Column("float")
  totalPrice: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
