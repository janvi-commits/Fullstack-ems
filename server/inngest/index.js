import { Inngest } from "inngest";
import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";
import LeaveApplication from "../models/LeaveApplication.js";
import sendEmail from "../config/nodemailer.js";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "EMS" });

// 1. auto-checkout for employees (🟢 FIXED: id aur triggers ab ek hi object `{}` mein hain)
const autoCheckOut = inngest.createFunction(
  { 
    id: "auto-check-out", 
    triggers: [{ event: "employee/check-out" }] 
  }, // 🟢 Pehla argument khatam (Object jisme id aur triggers dono hain)
  async ({ event, step }) => { // 🟢 Doosra argument: Handler function
    const { employeeId, attendanceId } = event.data;

    // wait for 9 hours
    await step.sleepUntil("wait-for-the-9-hours", new Date(new Date().getTime() + 9 * 60 * 60 * 1000));
   
    let attendance = await Attendance.findById(attendanceId); 
    if (!attendance?.checkOut) {
        const employee = await Employee.findById(employeeId);    
        if (!employee) return;

        // send reminder email
        await sendEmail({
            to: employee.email,
            subject: "Attendance Checkout Reminder",
            body: `<div style="max-width:600px">
                       <h2>Hi, ${employee.firstName}, 👋</h2> 
                       <p style="font-size:16px">You have a check-in in ${employee.department} today:</p>
                       <p style="font-size:18px; font-weight:bold; color:#007bff; margin:8px 0;">${new Date(attendance?.checkIn).toLocaleTimeString()}</p>
                       <p style="font-size:16px;">Please check-out in one hour</p>
                       <p style="font-size:16px;">Best Regards,</p>
                       <p style="font-size:16px;">EMS</p>
                    </div>`
        });

        // After 10 hrs mark attendance as checkedout with status "LATE"
        await step.sleepUntil("wait-for-1-hour", new Date(new Date().getTime() + 1 * 60 * 60 * 1000));

        attendance = await Attendance.findById(attendanceId);
        if (!attendance?.checkOut) {
            attendance.checkOut = new Date(attendance.checkIn).getTime() + 4 * 60 * 60 * 1000;
            attendance.workingHrs = 4; 
            attendance.dayType = "Half Day";
            attendance.status = "LATE";
            await attendance.save(); 
        }
    }
  }
);

// 2. send email to admin if action not taken within 24 hrs (🟢 FIXED: brackets fixed here too)
const leaveApplicationReminder = inngest.createFunction(
    { 
      id: "leave-application-reminder", 
      triggers: [{ event: "leave/pending" }] 
    }, // 🟢 Pehla argument object
    async ({ event, step }) => { // 🟢 Doosra argument handler
        const { leaveApplicationId } = event.data;

        // wait for 24 hours
        await step.sleepUntil("wait-for-the-24-hours", new Date(new Date().getTime() + 24 * 60 * 60 * 1000));

        const leaveApplication = await LeaveApplication.findById(leaveApplicationId);

        if (leaveApplication?.status === 'PENDING') {
            const employee = await Employee.findById(leaveApplication.employeeId);
            if (!employee) return;

            await sendEmail({
                to: process.env.ADMIN_EMAIL,
                subject: "Leave Application reminder",
                body: `<div style="max-width:600px">
                          <h2>Hi, Admin 👋</h2>
                          <p style="font-size:16px">You have a pending leave application from ${employee.firstName} (${employee.department}):</p>
                          <p style="font-size:16px;">Please make sure to take action on this leave application.</p>
                          <br />
                          <p style="font-size:16px;">Best Regards,</p>
                          <p style="font-size:16px;">EMS</p>
                       </div>`
            });
        }
    }
);

// 3. cron : Check attendance at 11:30 AM IST (06:00 UTC)
const attendanceReminderCron = inngest.createFunction(
    { 
      id: "attendance-reminder-cron", 
      cron: "0 0 6 * * *" 
    }, // 🟢 Cron configuration bhi pehle argument mein hi rehti hai
    async ({ step }) => {
        const today = await step.run("get-today-date", () => {
            const startUTC = new Date(new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }) + "T00:00:00+05:30");
            const endUTC = new Date(startUTC.getTime() + 24 * 60 * 60 * 1000);
            return {
                startUTC: startUTC.toISOString(),
                endUTC: endUTC.toISOString() 
            };
        });

        const activeEmployees = await step.run("get-active-employees", async () => {
            const employees = await Employee.find({ isDeleted: false, employmentStatus: "ACTIVE" }).lean();
            return employees.map((e) => ({
                _id: e._id.toString(),
                firstName: e.firstName, 
                lastName: e.lastName, 
                email: e.email, 
                department: e.department
            }));
        });

        const onLeaveIds = await step.run("get-on-leave-ids", async () => {
            const leaves = await LeaveApplication.find({ 
                status: "APPROVED",
                startDate: { $lte: new Date(today.endUTC) },
                endDate: { $gte: new Date(today.startUTC) }, 
            }).lean();
            return leaves.map((l) => l.employeeId.toString());
        });

        const checkedInIds = await step.run("get-checked-in-ids", async () => {
            const attendance = await Attendance.find({
                date: { $gte: new Date(today.startUTC), $lt: new Date(today.endUTC) },
            }).lean();
            return attendance.map((a) => a.employeeId.toString()); 
        });

        const absentEmployees = activeEmployees.filter(
            (emp) => !onLeaveIds.includes(emp._id) && !checkedInIds.includes(emp._id)
        );

        if (absentEmployees.length > 0) {
            await step.run("send-reminder-emails", async () => {
                const emailPromises = absentEmployees.map((emp) => {
                    return sendEmail({ 
                        to: emp.email, 
                        subject: "Attendance Reminder - Please mark your attendance",
                        body: `<div style="max-width:600px">
                                    <h2>Hi, ${emp.firstName} 👋,</h2>
                                    <p style="font-size:16px">We noticed you haven't marked your attendance yet today.</p>
                                    <p style="font-size:16px;">The deadline was <strong>11:30 AM</strong> and your attendance is still missing.</p>
                                    <p style="font-size:16px;">Please check-in as soon as possible or contact your admin.</p>
                                    <br />
                                    <p style="font-size:16px;">Best Regards,<br/><strong>EMS Team (${emp.department})</strong></p>
                                </div>`
                    });
                });
                await Promise.all(emailPromises);
                return { emailSent: absentEmployees.length };
            });
        }
    }
);

// Export functions  
export const functions = [
  autoCheckOut,
  leaveApplicationReminder,
  attendanceReminderCron
];