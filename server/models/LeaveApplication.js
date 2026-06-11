import mongoose from 'mongoose'


const leaveApplicationSchema = new mongoose.Schema({
    employeeId : {type : mongoose.Schema.Types.ObjectId, ref:"Employee", required:true },
    type : {type: String, enum : ["Sick", "CASUAL", "ANNUAL"], required:true},
    StartDate : {type: Date, required:true},
    EndDate : {type: Date, required:true},
    reason : {type: String, required:true},
    status : {type: String, enum : ["PENDING", "APPROVED", "REJECTED"], default:"PENDING"}
}, {timestamps : true})

const leaveApplication = mongoose.model.LeaveApplication || mongoose.model("LeaveApplication", leaveApplicationSchema)

export default leaveApplication;