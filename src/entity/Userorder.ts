import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
  ManyToOne,
  OneToMany,
} from "typeorm";
import User from "./User";
import { UserAddress } from "./UserAddress";
import { UserTransaction } from "./UserTransaction";

@Entity()
export class UserOrder {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User)
  user: User;

  @ManyToOne(() => UserAddress, { nullable: true })
  userAddress: UserAddress;

  @Column("float")
  totalAmount: number;

  @Column("varchar", { default: "pending" })
  status: string; // pending  | rejected | confiremed | out for dev | delieverd

  @OneToMany(
    () => UserTransaction,
    (userTransaction) => userTransaction.userOrder
  )
  userTransaction: UserTransaction;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
