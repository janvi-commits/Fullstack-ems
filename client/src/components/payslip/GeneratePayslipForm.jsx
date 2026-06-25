import { Loader, Loader2, Plus, XIcon } from 'lucide-react'
import React, { useState } from 'react'
import { months } from '../../assets/assets'
import api from '../../api/axios'
import toast from 'react-hot-toast'

const GeneratePayslipForm = ({ employee, onSuccess }) => {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className='btn-primary flex items-center gap-2'
      >
        <Plus className='w-3.5 h-3.5' />
        Generate Slip
      </button>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true);
    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData.entries())
    try {
      await api.post('/payslip', data)
      setOpen(false)
      onSuccess()
      toast.success("Payslip created successfully");
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    }finally{
      setLoading(false)
    }
  }

  return (
    <>
      <div className='fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
        <div className='card max-w-lg w-full p-6 animate-slide-up'>
          
          <div className='flex justify-between items-center mb-6'>
            <h3 className='text-lg font-semibold text-slate-5900'>
              Generate Monthly Slips
            </h3>

            <button
              onClick={() => setOpen(false)}
              className='text-slate-400 hover:text-slate-600 p-1'
            >
              <XIcon />
            </button>
          </div>

          <form onSubmit={handleSubmit} className='space-y-4'>

            <div>
              <label className='block text-sm font-medium text-slate-700 mb-2'>
                Employee
              </label>

              <select name="employeeId" className='w-full border p-2 rounded'>
                {employee.map((e) => (
                  <option key={e._id} value={e.id}>
                    {e.firstName} {e.lastName} ({e.position})
                  </option>
                ))}
              </select>
            </div>

            {/* Month Select */}
            <div className='grid grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-slate-700 mb-2'>Month</label>

                <select name="month" className='w-full border p-2 rounded'>
                {months.map((m) =>{
                      return <option key={m}>{m}</option>
                 })}
                </select>
              </div>

              <div>
                <label className='block text-sm font-medium text-slate-700 mb-2'>Year</label>
                <input type="number" name="year" defaultValue={new Date().getFullYear()} />
              </div>
{/* basic salary */}

               <div>
                <label className='block text-sm font-medium text-slate-700 mb-2'>
                    Basic Salary
                </label>
                <input type="number" name="basicSalary" required placeholder='5000' />
              </div>

              {/* allowances and deductions */}
                 <div className='grid grid-cols-2'>
                <div>
                <label className='block text-sm font-medium text-slate-700 mb-2'>Allowance</label>

                <input type="number" name="allowances" defaultValue="0" required placeholder='5000' />
              </div>


               <div>
                <label className='block text-sm font-medium text-slate-700 mb-2'>Deductions</label>

                <input type="number" name="deductions" required defaultValue = "0" placeholder='5000' />
              </div>
            </div>
                 </div>
              {/* buttons */}
              <div className='flex items-center justify-end gap-3'>
 <div>
                <button onClick={()=> setOpen(false)} type="button" className='btn-secondary'>
                   Cancel
                </button>
                 </div>
<div>
<button disabled={loading} type="submit" className='btn-primary flex items-center'>
                    {loading && <Loader2 className='w-3 h-3 mr-2 animate-spin'/>}
                    Generate
                </button>
</div>
                
             
              </div>
             
            

          </form>
        </div>
      </div>
    </>
  )
}

export default GeneratePayslipForm