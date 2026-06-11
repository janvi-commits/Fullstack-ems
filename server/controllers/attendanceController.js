import Attendance from "../models/Attendance.js"
import Employee from "../models/Employee.js"


export const clockInOut = async (req, res) => {
    const session = req.session
    const employee = await Employee.findOne({userId: session.userId})
        if(!employee) return res.status(404).json({error : "Employee not found"})
        if(employee.isDeleted) return res.status(404).json({error : "Your account is deactivated you can't clock in/out"})

            const today = new Date();
            today.setHours(0, 0, 0, 0)

            const existing = await Attendance.findOne({
                employeeId : employee._id,
                date: today,
            })

            const now = new Date()
            if(!existing){
                const isLate = now.getHours() >= 9 || (now.getHours === 9 && now.getMinutes > 0)
                const attendance = await Attendance.create({
                    employeeId : employee_.id,
                    date : today,
                    checkIn : now,
                    status : isLate ? "Late" : "PRESENT"
                })

                await inngest.send({
                    name : "employee/check-out",
                    data : {
                        employeeId : employee._id,
                        attendanceId : attendance._id,
                        
                    }
                })
                return res.json({success:true, type:"CHECK_IN", data:attendance})
            }else if(!existing.checkOut){
                const checkInTime = new Date(existing.checkIn).getTime()
                const diffMs = now.getTime() - checkInTime;
                const diffHours = diffMs / (1000 * 60 * 60) 
                existing.checkOut = now
            }

            // compuute working hrs and day type
            const workingHrs = parseFloat(diffHours.tofixed(2))
            let dayType = "Half Day";
            if(workingHrs >= 8 ) dayType = 'Full Day'
            else if(workingHrs >= 6 ) dayType = 'Three Quater Day'
            else if(workingHrs >= 4 ) dayType = 'Half Day'
            else dayType = 'Short Day'

            existing.workingHrs = workingHrs;
            existing.dayType = dayType;

            await existing.save();
            return res.json({success : true, type: "CHECK_OUT", data:existing})
}

export const getAttendance = async (req, res) => {
    try {
        const session = req.session;
        const employee = await Employee.findOne({
          userId : session.userId
        })
        if(!employee) return res.status(404).json({error : "Employee not found"})
        const limit = req.query.limit || 30
        const history = Attendance.find({
            employeeId : employee._id
        })
        .sort({date : -1})
        .limit(limit)

        return res.json({
            data : history,
            employee : {isDeleted : employee.isDeleted}
        })
    } catch (error) {
        return res.status(500).json({error : "failed to fetch attendance"})
    }
}