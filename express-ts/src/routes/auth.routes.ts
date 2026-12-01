import { Router} from "express";
import { authController } from "../controllers/auth.controller.js";
import { authGuard } from "../middlewares/auth.middleware.js";

const authRouter = Router();

authRouter.post("/signup", authController.registerUser);
authRouter.post("/login", authController.loginUser);
authRouter.post("/refresh", authController.rotateTokens);
authRouter.post("/logout", authController.logout);
authRouter.post("/logoutAll", authGuard, authController.logoutAll);

export default authRouter;
