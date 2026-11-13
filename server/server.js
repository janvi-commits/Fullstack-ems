import express from "express";
import cors from "cors";
import multer from 'multer';
import "dotenv/config";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import employeeRouter from "./routes/employeeRoutes.js";
import profileRouter from "./routes/profileRoutes.js";
import attendanceRouter from "./routes/attendanceRoute.js";
import leaveRouter from "./routes/leaveRoute.js";
import payslipRouter from "./routes/payslipRoutes.js";
import dashboardRoute from "./routes/dashboardRoutes.js";
import automationRouter from "./routes/automationRoute.js";
import notificationRouter from "./routes/notificationRoute.js";

const app = express()
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors())
app.use(express.json())
app.use(multer().none())
app.get("/", (req, res) => res.send("Server is running"))
app.use("/api/auth", authRouter)
app.use("/api/employees", employeeRouter)
app.use("/api/profile", profileRouter)
app.use("/api/attendance", attendanceRouter)
app.use("/api/leaves", leaveRouter)
app.use("/api/payslip", payslipRouter)
app.use("/api/dashboard", dashboardRoute)
app.use("/api/automation", automationRouter);
app.use("/api/notifications", notificationRouter);


await connectDB();
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))