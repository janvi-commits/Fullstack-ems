
import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";
import LeaveApplication from "../models/LeaveApplication.js";
import User from "../models/User.js";
import sendEmail from "../config/nodemailer.js";

// Existing Attendance Automation
export const processAutoCheckout = async () => {
    const now = new Date();

    // Reminder after 9 hours 30 minutes
    const reminderTime = new Date(
        now.getTime() - 9.5 * 60 * 60 * 1000
    );

    // Auto checkout after 10 hours 30 minutes
    const autoCheckoutThreshold = new Date(
        now.getTime() - 10.5 * 60 * 60 * 1000
    );

    const pendingAttendances = await Attendance.find({
        checkOut: null,
        checkIn: { $lte: reminderTime }
    });

    for (const attendance of pendingAttendances) {
        try {
            const employee = await Employee.findById(attendance.employeeId);

            if (!employee) continue;

            // STEP 1: Checkout reminder
            if (!attendance.checkoutReminderSentAt) {
                const claimed = await Attendance.updateOne(
                    {
                        _id: attendance._id,
                        checkOut: null,
                        checkoutReminderSentAt: null
                    },
                    {
                        $set: { checkoutReminderSentAt: now }
                    }
                );

                if (claimed.modifiedCount > 0) {
                    try {
                        await sendEmail({
                            to: employee.email,
                            subject: "Attendance Reminder - Check Out",
                            body: `
                                <h2>Hello ${employee.firstName},</h2>
                                <p>You checked in more than 9 hours and 30 minutes ago and haven't checked out yet.</p>
                                <p>Please check out from your EMS account.</p>
                                <p>Thank you,<br/>HR Team</p>
                            `
                        });

                        console.log(`Checkout reminder sent to ${employee.email}`);
                    } catch (emailError) {
                        await Attendance.updateOne(
                            {
                                _id: attendance._id,
                                checkoutReminderSentAt: now
                            },
                            {
                                $set: { checkoutReminderSentAt: null }
                            }
                        );

                        console.error("Reminder email failed:", emailError.message);
                    }
                }
            }

            // STEP 2: Auto checkout
            if (attendance.checkIn <= autoCheckoutThreshold) {
                const actualCheckoutTime = new Date(
                    attendance.checkIn.getTime() + 9.5 * 60 * 60 * 1000
                );

                const result = await Attendance.updateOne(
                    {
                        _id: attendance._id,
                        checkOut: null
                    },
                    {
                        $set: {
                            checkOut: actualCheckoutTime,
                            workingHrs: 9.5,
                            dayType: "FULL DAY",
                            status: "LATE"
                        }
                    }
                );

                if (result.modifiedCount > 0) {
                    console.log(`Auto checkout completed for ${employee.email}`);
                }
            }
        } catch (error) {
            console.error(
                `Auto checkout processing failed for attendance ${attendance._id}:`,
                error.message
            );
        }
    }
};


// NEW: Leave Reminder Automation
export const processPendingLeaveReminders = async () => {
    const now = new Date();

    // Only leaves submitted 24 hours ago or earlier
    const twentyFourHoursAgo = new Date(
        now.getTime() - 24 * 60 * 60 * 1000
    );

    // Find Admin email addresses
    const admins = await User.find({
        role: "ADMIN",
        email: { $exists: true, $ne: "" }
    }).select("email");

    const adminEmails = admins
        .map(admin => admin.email)
        .filter(Boolean);

    if (adminEmails.length === 0) {
        console.log("No Admin email addresses found.");
        return;
    }

    // Find leaves that are still pending after 24 hours
    const pendingLeaves = await LeaveApplication.find({
        status: "PENDING",
        createdAt: { $lte: twentyFourHoursAgo },
        reminderSentAt: null
    }).populate("employeeId", "firstName lastName");

    for (const leave of pendingLeaves) {
        try {
            // Claim this leave so concurrent jobs don't send duplicate emails
            const claimed = await LeaveApplication.updateOne(
                {
                    _id: leave._id,
                    status: "PENDING",
                    reminderSentAt: null
                },
                {
                    $set: { reminderSentAt: now }
                }
            );

            if (claimed.modifiedCount === 0) continue;

            const employee = leave.employeeId;

            try {
                await sendEmail({
                    to: adminEmails.join(","),
                    subject: "Pending Leave Application Reminder",
                    body: `
                        <h2>Pending Leave Application</h2>
                        <p>A leave application is still waiting for approval after 24 hours.</p>
                        <p><strong>Employee:</strong> ${employee
                            ? `${employee.firstName} ${employee.lastName}`
                            : "Employee details unavailable"}</p>
                        <p><strong>Leave Type:</strong> ${leave.type}</p>
                        <p><strong>Start Date:</strong> ${new Date(leave.startDate).toDateString()}</p>
                        <p><strong>End Date:</strong> ${new Date(leave.endDate).toDateString()}</p>
                        <p><strong>Reason:</strong> ${leave.reason}</p>
                        <p>Please log in to EMS and review this application.</p>
                        <p>Thank you,<br/>EMS</p>
                    `
                });

                console.log(`Leave reminder sent for application ${leave._id}`);
            } catch (emailError) {
                // Reset the claim so a later scheduled run can retry
                await LeaveApplication.updateOne(
                    {
                        _id: leave._id,
                        reminderSentAt: now
                    },
                    {
                        $set: { reminderSentAt: null }
                    }
                );

                console.error(
                    `Leave reminder email failed for ${leave._id}:`,
                    emailError.message
                );
            }
        } catch (error) {
            console.error(
                `Leave reminder processing failed for ${leave._id}:`,
                error.message
            );
        }
    }
};
