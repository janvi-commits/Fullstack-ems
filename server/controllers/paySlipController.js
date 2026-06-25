
// post employee

import Employee from "../models/Employee.js"
import Payslip from "../models/Payslip.js"


// POST /api/payslips1
export const createPayslip = async(req, res) => {
   try {
      console.log("====== CREATE PAYSLIP HIT ======");
console.log("METHOD:", req.method);
console.log("BODY:", req.body);
     const {employeeId, month, year, basicSalary, allowances, deductions} = req.body;

    if(!employeeId || !month || !year || !basicSalary){
        return res.status(400).json({error : "Missing fields"});
    }
    const netSalary = Number(basicSalary) + Number(allowances || 0) - Number(deductions || 0);

    const payslip = await Payslip.create({
        employeeId,
        month : String(month),
        year : Number(year),
        basicSalary : Number(basicSalary),
        allowances : Number(allowances || 0),
        deductions : Number(deductions || 0),
        netSalary
    })
    return res.json({success:true, data:payslip })
   } catch (error) {
      console.error("CREATE PAYSLIP ERROR:", error);

      return res.status(500).json({
         error: error.message
      });
   }
}


export const getPayslips = async (req, res) => {
  try {
    const session = req.session;
    const isAdmin = session.role === "ADMIN";

    if (isAdmin) {
      const payslips = await Payslip.find()
        .populate("employeeId")
        .sort({ createdAt: -1 });

      const data = payslips.map((p) => {
        const obj = p.toObject();

        return {
          ...obj,
          id: obj._id.toString(),
          employee: obj.employeeId,
          employeeId: obj.employeeId?._id?.toString(),
        };
      });

      return res.json({ data });
    }

    const employee = await Employee.findOne({
      userId: session.userId,
    });

    if (!employee) {
      return res.status(404).json({
        error: "Employee not found",
      });
    }

    const payslips = await Payslip.find({
      employeeId: employee._id,
    }).sort({ createdAt: -1 });

    return res.json({ data: payslips });

  } catch (error) {
    console.error("GET PAYSLIPS ERROR:", error);

    return res.status(500).json({
      error: error.message,
    });
  }
};

export const getPayslipById = async (req, res) => {
   try {
        console.log("PARAMS:", req.params);
     const {id} = req.params;
    const payslip = await Payslip.findById(id).populate("employeeId").lean()
     console.log("FOUND PAYSLIP:", payslip);
    if(!payslip) return res.status(400).json({error : "Payslip not found"});
    const result = {
        ...payslip,
        id : payslip._id.toString(),
        employee : payslip.employeeId
    }
    return res.json(result)
   } catch (error) {
        return res.status(500).json({error : error.message})

   }

}