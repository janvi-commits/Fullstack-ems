import mongoose from 'mongoose'

const payslipSchema = new mongoose.Schema({
    employeeId : {type : mongoose.Schema.Types.ObjectId, ref:"Employee", required:true },
    month : {type: Date, required:true},
    year : {type: Date, required:true},
    basicSalary : {type: Date, required:true},
    allowance : {type: String, required:true},
    deductions : {type: String, enum : ["PENDING", "APPROVED", "REJECTED"], default:"PENDING"}
}, {timestamps : true})

const payslip = mongoose.model.payslipSchema || mongoose.model("paySlipSchema", payslipSchema)

export default payslip;