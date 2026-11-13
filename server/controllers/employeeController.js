import Employee from "../models/Employee.js";
import bcrypt from 'bcrypt'
import mongoose from "mongoose";
import User from "../models/User.js";

export const getEmployees = async(req,res)=>{

   try{

      const { department } = req.query;
      const where = {};

      if(department){
         where.department = department;
      }

      const employees = await Employee.find(where)
      .sort({ createdAt:-1 })
      .populate("userId","email role")
      .lean()
      
      const result = employees.map(
         ({_id,userId,...rest})=>({
            ...rest,
            id:_id.toString(),

            user:userId
            ?{
               email:userId.email,
               role:userId.role
            }
            :null

         })
      );

      return res.status(200).json(result);

   }

   catch(error){
      console.error(error);
      return res.status(500).json({
      message:"Failed to fetch employees"
   });

   }
}

export const createEmployee = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      position,
      department,
      basicSalary,
      allowances,
      deductions,
      joinDate,
      password,
      role,
      employmentStatus,
      bio,
    } = req.body;

    // Required field validation
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({
        success: false,
        error: "Required fields are missing",
      });
    }

    // Phone validation
    const phoneRegex = /^[6-9]\d{9}$/;

    if (phone && !phoneRegex.test(phone)) {
      return res.status(400).json({
        success: false,
        error: "Invalid phone number. Enter a valid 10-digit mobile number",
      });
    }

    // Salary validation
    const salary = Number(basicSalary ?? 0);
    const allowance = Number(allowances ?? 0);
    const deduction = Number(deductions ?? 0);

    if (
      !Number.isFinite(salary) ||
      !Number.isFinite(allowance) ||
      !Number.isFinite(deduction) ||
      salary < 0 ||
      allowance < 0 ||
      deduction < 0
    ) {
      return res.status(400).json({
        success: false,
        error: "Invalid salary details",
      });
    }

    // Date validation
    const parsedDate = new Date(joinDate);

    if (!joinDate || Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        success: false,
        error: "Invalid joining date",
      });
    }

    await session.withTransaction(async () => {

      const hashed = await bcrypt.hash(password, 10);

      const [user] = await User.create(
        [{
          email,
          password: hashed,
          role: role || "EMPLOYEE",
        }],
        { session }
      );

      const [employee] = await Employee.create(
        [{
          userId: user._id,
          firstName,
          lastName,
          email,
          phone,
          position,
          department,
          basicSalary: salary,
          allowances: allowance,
          deductions: deduction,
          joinDate: parsedDate,
          employmentStatus: employmentStatus || "ACTIVE",
          bio: bio || "",
        }],
        { session }
      );

      res.locals.createdEmployee = employee;
    });

    return res.status(201).json({
      success: true,
      employee: res.locals.createdEmployee,
    });

  } catch (error) {

    console.error("Create employee error:", error);

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: "Email already exists",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        error: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      error: "Failed to create employee",
    });

  } finally {
    await session.endSession();
  }
};


// for update
export const updateEmployee = async(req, res) => {
   try {
      const {id} = req.params;
      const {firstName, lastName, email, phone, position, department, basicSalary, allowances, deductions, password, role, bio, employmentStatus} = req.body

        const employee = await Employee.findById(id);
        if(!employee) return res.status(404).json({error: "Employee not found"})

      const updatedEmployee = await Employee.findByIdAndUpdate(
        id,
        {
          firstName,
          lastName,
          email,
          phone,
          position,
          department,
          basicSalary: Number(basicSalary || 0),
          allowances: Number(allowances || 0),
          deductions: Number(deductions || 0),
          employmentStatus: employmentStatus || "ACTIVE",
          bio: bio || ""
        },
        { new: true }
      );
     // update user record
         const userUpdate = {email}
         if(role) userUpdate.role = role;
         if(password) userUpdate.password = await bcrypt.hash(password, 10)
            await User.findByIdAndUpdate(employee.userId, userUpdate)

         return res.status(200).json({
         success: true,
         employee: updatedEmployee
      });
   } catch (error) {
  console.error("Update employee error:", error);

  if (error.code === 11000) {
    return res.status(400).json({
      error: "Email already exists"
    });
  }

  return res.status(500).json({
    error: error.message
  });
}
}
   // for delete
 export const deleteEmployee = async(req, res) =>{
      try {
         const {id} = req.params;
         const employee = await Employee.findById(id)
         if(!employee) return res.status(400).json({error : "Employee not found"})

            employee.isDeleted = true;
            employee.employmentStatus = "INACTIVE"
            await employee.save()
             return res.status(202).json({success : true})

      } catch (error) {
          return res.status(500).json({error : "Failed to delete employee"});
      }
   }
