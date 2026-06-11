import {Router} from "express";
import {protect, protectAdmin} from "../middleware/auth.js"
import { createPayslip, getPayslipById, getPayslips } from "../controllers/paySlipController.js";

const payslipRouter = Router();

payslipRouter.get("/", protect, getPayslips)
payslipRouter.post("/", protect, protectAdmin, createPayslip)
payslipRouter.patch("/:id", protect , getPayslipById)

export default payslipRouter