import { Router } from "express";
import { changePassword } from "../../../controller/Api/password";

const passwordroute = Router();

passwordroute.post("/", changePassword);

export default passwordroute;
