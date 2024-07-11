import { Response, Router } from "express";
import { login, register } from "../../controller/Api/AuthController";
import authenticate from "../../middleware/authenticate";
import { ExReq } from "../../types/auth";
import { getCart } from "../../controller/cartController";
import cartRoutes from "./cart";
import productRoutes from "./product";
import checkoutRoutes from "./uploads/checkout";
import paymentRouter from "./uploads/Payments";
import { updateUserDetails } from "../../controller/Api/userController";
import userOrderRoutes from "./uploads/userorder";
import { changePassword } from "../../controller/Api/password";
const apiRouter = Router();

apiRouter.post("/auth/login", login);
apiRouter.post("/auth/register", register);

apiRouter.get("/user/profile", authenticate, (req: ExReq, res: Response) => {
  res.json(req.user);
});
apiRouter.use("/cart", authenticate, cartRoutes);
apiRouter.use("/products", authenticate, productRoutes);
apiRouter.use("/checkout", authenticate, checkoutRoutes);
apiRouter.use("/paymentUpload", authenticate, paymentRouter);
apiRouter.use("/user/update", authenticate, updateUserDetails);
apiRouter.use("/user/order", authenticate, userOrderRoutes);
apiRouter.use("/changepassword", authenticate, changePassword);
export default apiRouter;
