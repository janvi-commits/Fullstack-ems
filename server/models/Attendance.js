import mongoose from "mongoose";


const attendanceSchema = new mongoose.Schema({
    employeeId :{type:mongoose.Schema.Types.ObjectId, required:true},
    date:{type:Date, required:true},
    checkIn :{type:Date, default:null},
    checkOut :{type:Date, default:null},
    status:{type:String, enum:["PRESENT", "ABSENT", "LATE"], default:"PRESENT"},
    role: {type:String, enum:["ADMIN", "EMPLOYEE"], Default:"EMPLOYEE"},
    workingHours: {type:Number, default:null},
    dayType:{type:String, enum:["FULL DAY", "THREE QUATER DAY", "HALF DAY", "SHORT DAY", null], default:null}

}, {timestamps:true})

const Attendance = mongoose.model.User || mongoose.model("Attendance", attendanceSchema)

export default Attendance;