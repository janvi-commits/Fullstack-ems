import {Router} from 'express';
import { changePassword, session, login } from "../controllers/authController.js";

const authRouter = Router();

authRouter.get("/session", session)
authRouter.post("/login", login)
authRouter.put("/change-password", changePassword)

export default authRouter