import { Request, Response, Router } from "express";
import { login, register } from "../../controller/Api/AuthController";
import authenticate from "../../middleware/authenticate";
import { ExReq } from "../../types/auth";
import { getCart } from "../../controller/cartController";
import cartRoutes from "./cart";

const apiRouter = Router();

apiRouter.post("/auth/login", login);
apiRouter.post("/auth/register", register);

apiRouter.get("/user/profile", authenticate, (req: ExReq, res: Response) => {
  res.json(req.user);
});

apiRouter.use("/cart", authenticate, cartRoutes);

export default apiRouter;
