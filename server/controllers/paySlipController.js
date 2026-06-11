
// post employee

import Employee from "../models/Employee.js"
import payslip from "../models/Payslip.js"


// POST /api/payslips
export const createPayslip = async(req, res) => {
   try {
     const {employeeId, month, year, basicSalary, allowances, deductions} = req.body

    if(!employeeId || !month || !year || basicSalary){
        return res.status(400).json({error : "Missing fields"})
    }
    const netSalary = Number(basicSalary) + Number(allowances || 0) - Number(deductions || 0)

    const payslip = await payslip.create({
        employeeId,
        month : Number(month),
        year : Number(year),
        basicSalary : Number(year),
        allowances : Number(allowances || 0),
        deductions : Number(deductions || 0),
        netSalary
    })
    return res.json({success:data, data:payslip })
   } catch (error) {
    return res.status(500).json({error : failed})
   }
}


export const getPayslips = async (req, res) => {
    try {
        const session = req.session
        const isAdmin = session.role === 'ADMIN'
        if(isAdmin){
            const payslip = await Payslip.find().populate("EmployeeId").sort({createdAt : -1});
        }
        const data = payslip.map((p)=>{
            const obj = p.toObject();
            return {
                ...obj,
                id : obj._id.toString(),
                employee : obj.employeeId,
                employeeId : obj.employeeId?._id?.toString()            }
        })
        return res.json({data})
    } catch (error) {
        const employee = await Employee.findOne({userId : session.userId})
        if(!employee) return res.status(404).json({error : "Not eeryone"})
        const payslip = await Payslip.find({employeeId : employee._id}).sort({createdAt : -1})
    }
}

export const getPayslipById = async (req, res) => {
   try {
     const {id} = req.params(id)
    const payslip = await payslip.findById(id).populate("EmployeeId").lean()
    if(!payslip) return res.status(400).json({error : "Missing fields"});
    const result = {
        ...payslip,
        id : payslip._id.toString(),
        employee : payslip.employeeId
    }
    return res.json(result)
   } catch (error) {
        return res.status(500).json({error : failed})

   }

}