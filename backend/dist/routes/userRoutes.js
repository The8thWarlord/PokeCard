import { Router } from "express";
import { fetchUser } from "../controller/userController.js";
const router = Router();
router.get("/register", fetchUser);
export default router;
//# sourceMappingURL=userRoutes.js.map