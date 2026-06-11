import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { getDashboard } from "../controllers/dashboardController.js";

const dashboardRoute = Router()

dashboardRoute.get('/', protect, getDashboard)

export default dashboardRoute