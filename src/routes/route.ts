import { Request, Response, Router } from "express";
import * as HomeController from "../controller/HomeController";
import apiRouter from "./api/api";

const router = Router();

router.get("/", HomeController.Home);
router.use("/api", apiRouter);

export default router;
