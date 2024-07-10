import { Router } from "express";
import { updateUserDetails } from "../.././../../../src/controller/Api/userController"; // Assuming you have an authentication middleware

const router = Router();

router.put("/user/update", updateUserDetails);

export default router;
