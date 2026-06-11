
import {DEPARTMENTS} from "../constants/department.js"
import Attendance from "../models/Attendance.js"
import Employee from "../models/Employee.js";
import LeaveApplication from "../models/LeaveApplication.js"
import payslip from "../models/Payslip.js";


// GET dashboard for employee and admin
// GET api/dashboard



export const getDashboard = async (req, res) => {
    try {
        const session = req.session;
        if(session.role === 'ADMIN'){
            const [totalEmployees, todayAttendance, pendingLeaves] = await Promise.all([
                Employee.countDoucuments({isDeleted : {$ne : true}}),
                Attendance.countDoucuments({
                    date:{
                        $gte : new Date(new Date().setHours(0,0,0,0)),
                        $lt : new Date(new Date().setHours(24,0,0,0)),
                    }
                }),
                LeaveApplication.countDoucuments({status : "PENDING"})
            ])
            return res.json({
                role : "ADMIN",
                totalEmployees,
                totalDepartments : DEPARTMENTS.length,
                todayAttendance,
                pendingLeaves
            })
        }else{
            const employee = await Employee.findOne({
                userId : session.userId,
            }).lean();
            if(!employee) return res.status(404).json({
                error: "Employee not found"
            });

            const today = new Date();
            const [currentMonthAttendance, pendingLeaves, latestPayslip] = await Promise.all([
                Attendance.countDoucuments({
                    employeeId : employee._id,
                    date:{
                        $gte : new Date(today.getFullYear(), today.getMonth(), 1),
                        $gte : new Date(today.getFullYear(), today.getMonth() + 1, 1),
                    }
                }).
                LeaveApplication.countDoucuments({
                    employeeId : employee._id,
                    status : "PENDING"
                }),
                payslip.findOne({employeeId : employee._id}).sort({
                    createdAt: -1 }).lean()
            ]) 
            return res.json({
                role : "EMPLOYEE",
                employee : {...employee, id:employee._id.toString()},
                currentMonthAttendance,
                pendingLeave,
                latestPayslip : latestPayslip ? {...latestPayslip, id: latestPayslip._id.toString()} : null
            })

        }
    } catch (error) {
        
    }
}