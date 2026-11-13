
import Attendance from "../models/Attendance.js";

// Auto Checkout Automation
export const processAutoCheckout = async () => {
    const now = new Date();

    // Auto checkout trigger after 10 hours 30 minutes
    const autoCheckoutThreshold = new Date(
        now.getTime() - 10.5 * 60 * 60 * 1000
    );

    // Find employees who checked in but haven't checked out
    const pendingAttendances = await Attendance.find({
        checkOut: null,
        checkIn: { $lte: autoCheckoutThreshold }
    });

    for (const attendance of pendingAttendances) {
        try {
            // Actual checkout time = check-in + 9.5 hours
            const actualCheckoutTime = new Date(
                attendance.checkIn.getTime() + 9.5 * 60 * 60 * 1000
            );

            // Update only if checkout hasn't already happened
            const result = await Attendance.updateOne(
                {
                    _id: attendance._id,
                    checkOut: null
                },
                {
                    $set: {
                        checkOut: actualCheckoutTime,
                        workingHrs: 9.5,
                        dayType: "FULL DAY"
                    }
                }
            );

            if (result.modifiedCount > 0) {
                console.log(
                    `Auto checkout completed for attendance ${attendance._id}`
                );
            }

        } catch (error) {
            console.error(
                `Auto checkout failed for attendance ${attendance._id}:`,
                error.message
            );
        }
    }

    console.log("Auto checkout automation executed successfully.");
};
