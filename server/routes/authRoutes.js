    import {Router} from 'express';
    import { changePassword, session, login } from "../controllers/authController.js";
import { protect } from '../middleware/auth.js';

    const authRouter = Router();

    authRouter.get("/session" ,protect, session)
    authRouter.post("/login", login)
    authRouter.put("/change-password", protect, changePassword)

    export default authRouter