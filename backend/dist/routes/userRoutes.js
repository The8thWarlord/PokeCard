import { Router } from "express";
import { fetchUser, registerUser } from "../controller/userController.js";
const router = Router();
router.get("/login", fetchUser);
router.post("/register", registerUser);
export default router;
//# sourceMappingURL=userRoutes.js.map