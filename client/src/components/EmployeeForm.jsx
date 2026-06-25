import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DEPARTMENTS } from '../assets/assets'
import { Loader2Icon } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../api/axios'

const EmployeeForm = ({initialData, OnSuccess, OnCancel}) => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const isEditMode = !!initialData
    const handleSubmit = async (e) =>{
        e.preventDefault()
        setLoading(true)

        const formElement = e.target
        const formData = new FormData(formElement)
        const employeeData = Object.fromEntries(formData.entries())

        //  Agar _id nahi mila, toh yeh automatic sirf id ko use kar lega!
        try {
            let response;
            if(isEditMode) {
                const employeeId = initialData.id || initialData._id;
                console.log(initialData)
                response = await api.put(`/employees/${employeeId}`, employeeData)
                console.log("employeeId =", employeeId);
                toast.success("Employee updated successfully")
            }else{
                response = await api.post('/employees', employeeData)
                toast.success("Employee created successfully")
            }
            if(OnSuccess) OnSuccess(response.data)
        } catch (error) {
            console.error("Form submit error : ", error)
            toast.error( error?.response?.data?.error || "Something went wrong")
        }
        finally{
            setLoading(false)
        }
    }
  return (
  <form onSubmit={handleSubmit} className='space y-6 max-w-3xl animate-fade-in'>
{/* personal iformation */}
<div className='card p-5 sm:p-6'>
    <h3 className='font-medium mb-2 pb-4 border-b border-slate-100'>
        Personal Information
    </h3>
    <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700'>
        <div>
            <label className='block mb-2'>First Name</label>
            <input type="text" name="firstName" required defaultValue={initialData?.firstName}/>
        </div>
         <div>
            <label className='block mb-2'>Last Name</label>
            <input type="text" name="lastName" required defaultValue={initialData?.lastName}/>
        </div>
         <div>
            <label className='block mb-2'>Join Date</label>
            <input type="date" name="joinDate" required defaultValue={initialData?.joinDate? new Date(initialData.joinDate).toISOString().split("T")[0] : ""}/>
        </div>
        <div>
            <label className='block mb-2'>Phone</label>
            <input type="tel" name="phone" required defaultValue={initialData?.phone}/>
        </div>
         <div className='sm:col-span-2'>
            <label className='block mb-2'>Bio (optional)</label>
            <textarea name="bio"  defaultValue={initialData?.bio} rows={3} className='resize-none' placeholder='Brief Description'/>
        </div>
    </div>
</div>

{/* Employment details */}
<div className='card p-5 sm:p-6'>
    <h3 className='font-medium mb-2 pb-4 border-b border-slate-100'>
        Personal Information
    </h3>
    <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700'>
        <div>
        <label className='block mb-2'>Department</label>
        <select className='text-sm' name="department" defaultValue={initialData?.department || ""}>
            <option value="">Select Department</option>
            {DEPARTMENTS.map((department) => (
                <option key={department} value={department}>{department}</option>
            ))}
        </select>
    </div>
    <div>
         <label className='block mb-2'>Position</label>
          <input type="text" name="position" required defaultValue={initialData?.position}/>
    </div>
     <div>
         <label className='block mb-2'>Basic Salary</label>
          <input type="number" name="basicSalary" min="0" required defaultValue={initialData?.basicSalary || 0}/>
    </div>
    <div>
        <label className='block mb-2'>Allowances</label>
        <input type="number" name="allowances" min="0" step="0.01" required defaultValue={initialData?.allowances || 0}/>
    </div>
      <div>
        <label className='block mb-2'>Deductions</label>
        <input type="number" name="deductions" min="0" step="0.01" required defaultValue={initialData?.deductions || 0}/>
    </div>
    {isEditMode && (
          <div>
        <label className='block mb-2'>Status</label>
        <select name="employmentStatus" required defaultValue={initialData?.employmentStatus || 0}>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">InActive</option>
        </select>
    </div>
    )}
</div>
</div>

{/* Account setup */}
<div className='card p-5 sm:p-6'>
    <h3 className='text-base font-medium text-slate-900 mb-2 pb-4 border-b border-slate-100'>
        Account Setup
    </h3>
    <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700'>
        <div className='sm:col-span-2'>
            <label className='block mb-2'>Work email</label>
            <input type="text" name="email" required defaultValue={initialData?.email}/>
        </div>
        {!isEditMode && (
 <div>
            <label className='block mb-2'>Temporary password</label>
            <input type="password" name="password" required/>
        </div>
        )}
        
                {isEditMode && (
 <div>
            <label className='block mb-2'>Change password</label>
            <input type="password" name="password" placeholder='Leave blank to keep current'/>
        </div>
        )}
         <div>
            <label className='block mb-2'>System role</label>
            <select name="role" required defaultValue={initialData?.user?.role || "EMPLOYEE"}>
                <option value="EMPLOYEE">Employee</option>
                <option value="ADMIN">Admin</option>
            </select>
        </div>
    </div>
</div>

{/* buttons */}
<div className='flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2'>
    <button onClick={()=>OnCancel ? OnCancel() : navigate(-1)}type='button' className='btn-secondary'>Cancel</button>

  <button type='submit' className='btn-primary' disabled={loading}>
    {loading && <Loader2Icon className='w-4 h-4 mr-2 animate-spin'/>}
    {isEditMode ? "Update Employee" : "Create Employee"}
  </button>
</div>
  </form>
  )
}

export default EmployeeForm
