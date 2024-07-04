import { Request } from "express";
import { User } from "../entity/User";

export interface ExReq extends Request {
  user?: User;
}
