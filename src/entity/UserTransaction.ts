import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from "typeorm";
import { UserOrder } from "./Userorder";
import { UserOrderItem } from "./UserOrderItem";
import User from "./User";

@Entity()
export class UserTransaction {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserOrder, (userOrder) => userOrder.userTransaction)
  userOrder: UserOrder;

  @ManyToOne(() => User)
  user: User;

  @Column("float")
  totalAmount: number;

  @Column("float")
  netAmount: number;

  @Column("float", { nullable: true })
  utrNumber: number;

  @Column("text", { nullable: true })
  image: string;

  @Column("varchar", { default: "pending" })
  paymentStatus: string; // pending  | rejected | confiremed | out for dev | delieverd

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
