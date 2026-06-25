import Attendance from "../models/Attendance.js"
import Employee from "../models/Employee.js"
import { inngest } from "../inngest/index.js" 

export const clockInOut = async (req, res) => {
    try {
        console.log("reached");
        const currentUserId = req.user?.userId || req.session?.userId || req.user?.id || req.user?._id;
        if (!currentUserId) {
            return res.status(401).json({ error: "Unauthorized: User identity missing" });
        }

        const employee = await Employee.findOne({ userId: currentUserId });
        if (!employee) return res.status(404).json({ error: "Employee not found" });
        if (employee.isDeleted) return res.status(403).json({ error: "Your account is deactivated you can't clock in/out" });

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const existing = await Attendance.findOne({
            employeeId: employee._id,
            date: today,
        });

        const now = new Date();

        // ==================== CHECK IN LOGIC ====================
        if (!existing) {
            const isLate = now.getHours() >= 9 || (now.getHours() === 9 && now.getMinutes() > 0);
            
            const attendance = await Attendance.create({
                employeeId: employee._id,
                date: today,
                checkIn: now,
                status: isLate ? "LATE" : "PRESENT",
                workingHrs: 0,       
                dayType: null         
            });

            return res.json({ success: true, type: "CHECK_IN", data: attendance });
        }

        // ==================== CHECK OUT LOGIC ====================
        if (existing.checkOut) {
            return res.status(400).json({ error: "You have already clocked out for today!" });
        }

        const checkInTime = existing.checkIn ? new Date(existing.checkIn).getTime() : now.getTime();
        const diffMs = now.getTime() - checkInTime;
        const diffHours = diffMs / (1000 * 60 * 60); 
        existing.checkOut = now;

        let workingHrs = parseFloat(diffHours.toFixed(2));
        if (isNaN(workingHrs) || workingHrs < 0) workingHrs = 0; 

        let dayType = "HALF DAY";
        if (workingHrs >= 8) dayType = 'FULL DAY';
        else if (workingHrs >= 6) dayType = 'THREE QUATER DAY';
        else if (workingHrs >= 4) dayType = 'HALF DAY';
        else dayType = 'SHORT DAY';

        existing.workingHrs = workingHrs;
        existing.dayType = dayType;

        await existing.save();
        return res.json({ success: true, type: "CHECK_OUT", data: existing });

    } catch (error) {
        console.error("🔥 CLOCK_IN_OUT CRASH LOG:", error.message || error);
        return res.status(500).json({ error: "Internal server error during clock in/out" });
    }
};

// ... aapka getAttendance controller bilkul same rahega usme koi dikkat nahi hai.
export const getAttendance = async (req, res) => {
    try {
        console.log("🟢 Reach successfully in attendance controller!");
        
        // 1. Ekdum safe tarike se ID nikalne ka jugaad (chahe id ho, _id ho, user ho ya session)
const currentUserId = req.user?.userId || req.session?.userId || req.user?.id || req.user?._id;
        if (!currentUserId) {
            return res.status(401).json({ error: "Unauthorized: User session identity missing" });
        }

        // 2. Employee ko dhoondo
        const employee = await Employee.findOne({ userId: currentUserId });
        
        if (!employee) {
            return res.status(404).json({ error: "Employee profile not found for this user" });
        }

        const limit = parseInt(req.query.limit) || 30;

        // 🟢 FIXED: Yahan 'await' jod diya hai! Ab query sahi se data laayegi
        const history = await Attendance.find({
            employeeId: employee._id
        })
        .sort({ date: -1 })
        .limit(limit);

        // Frontend ko makkhan ki tarah data return karo
        return res.json({
            history: history || [], // Aapke frontend mein map karne ke liye seedha array
            employee: { isDeleted: employee.isDeleted || false }
        });

    } catch (error) {
        console.error("🔥 Attendance Controller Breakdown:", error); // Terminal mein error dekhne ke liye
        return res.status(500).json({ error: "Failed to fetch attendance history" });
    }
}