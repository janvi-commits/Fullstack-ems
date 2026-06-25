import { inngest } from "../inngest/index.js";
import Employee from "../models/Employee.js";
import leaveApplication from "../models/LeaveApplication.js";


export const createLeave = async (req, res) => {

try {
     const session = req.session;
         console.log("SESSION:", session);
console.log("BODY:", req.body);
    const employee = await Employee.findOne({
        userId : session.userId
    })
    if(!employee) return res.status(404).json({error : "Employee not found"});
    
    const {type, startDate, endDate, reason} = req.body;
    if (!type || !startDate || !endDate || !reason) {
        return res.status(400).json({error : "Missing fields"})
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (new Date(startDate) <= today || new Date(endDate) <= today){
        return res.status(400).json({error : "Leave dates must be in future"})
    }
        if (new Date(endDate) < new Date(startDate)){
        return res.status(400).json({error : "End date cannot be before start Date"})
    }

    const leave = await leaveApplication.create({
        employeeId : employee._id,
        type,
        startDate : new Date(startDate),
        endDate : new Date(endDate),
        reason,
        status : "PENDING"
    })
    await inngest.send({
        name : "leave/pending",
        data : {leaveApplicationId : leave._id}
    })
    return res.json({success:true, data:leave})
}
catch (error) {
      console.error("CREATE LEAVE ERROR:", error);
      return res.status(500).json({
          error: error.message
      });
}
  
}
export const getLeaves = async (req, res) => {
        try {
            const session = req.session;
            const isAdmin = session.role === 'ADMIN'
            if(isAdmin){
            const status = req.query.status
            const where = status ? {status} : {};
            const leave = await leaveApplication.find(where)
            .populate("employeeId")
            .sort({createdAt : -1})
            .lean();
            return res.json({data : leave})
            }else{
                const employee = await Employee.findOne({
                    userId : session.userId
                }).lean()
                if(!employee) return res.status(404).json({error : "Employee not found"});

                const leaves = await leaveApplication.find({
                    employeeId : employee._id
                })
                .sort({createdAt : -1})
                .lean();

                return res.json({
                    data : leaves,
                })
            }
          
        } catch (error) {
  console.error("GET LEAVES ERROR:", error);

  return res.status(500).json({
    error: "Failed to fetch leaves"
  });
}
}

export const updateLeaveStatus = async(req, res) => {
    try {
       const {id} = req.params;
       const {status} = req.body;

    //    Allowed status
    const allowedStatus = [
        "APPROVED",
        "REJECTED"
    ]

    if(!allowedStatus.includes(status)){
         return res.status(400).json({
        error: "Invalid status"
      });
    }

    // find leave request 
    const leave = await leaveApplication.findById(id);
    if(!leave) {
          return res.status(404).json({
        error: "Leave request not found"
      });
    }

    // update status 
    leave.status = status;
    await leave.save();

     return res.status(200).json({
      success: true,
      message: `Leave ${status.toLowerCase()} successfully`,
      data: leave
    });
    } catch (error) {
         return res.status(500).json({
      error: "Failed to update leave status"
    }); 
    }
}