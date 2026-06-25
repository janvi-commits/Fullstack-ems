import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { dummyPayslipData } from '../assets/assets';
import { format } from 'date-fns'
import api from '../api/axios';

const PrintPayslip = () => {
    const {id} = useParams();
    const[paySlip, setPayslip] = useState(null)
    const[loading, setLoading] = useState(true)

   useEffect(() => {
  console.log("ID FROM URL:", id);

  api.get(`/payslip/${id}`)
    .then((res) => {
      console.log("PAYSLIP RESPONSE:", res.data);
      setPayslip(res.data);
    })
    .catch((err) => {
      console.log("ERROR:", err.response?.data || err);
    })
    .finally(() => setLoading(false));
}, [id]);

    if(!paySlip) return <p className='text-center py-12 text-slate-400'>Payslip not found.</p>
  return (
    <div className='max-w-2xl mx-auto p-8 bg-white animate-fade-in'>
      <div className='text-center border-b border-slate-200 pb-6 mb-8'>
        <h1 className='text-xl font-bold text-slate-900 tracking-tight'>PAYSLIP</h1>
<p className='text-slate-500 text-xs mt-1'>
  {paySlip.month} {paySlip.year}
</p>      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        <div>
            <p className='text-xs text-slate-400 uppercase tracking-wider'>Employee Name</p>
            <p className='font-semibold text-slate-700 text-sm'>{paySlip.employee?.firstName} {paySlip.employee?.lastName}</p>
        </div>

         <div className='text-xs text-slate-400 '>
            <p className='text-xs text-slate-400  tracking-wider uppercase '>Position</p>
            <p className='font-semibold text-slate-700 text-sm'>{paySlip.employee?.position}</p>
        </div>

         <div>
            <p className='text-xs text-slate-400 uppercase tracking-wider mb-1'>Email</p>
            <p className='font-semibold text-slate-700 text-sm'>{paySlip.employee?.email}</p>
        </div>

         <div>
            <p className='text-xs text-slate-400 uppercase tracking-wider mb-1'>Period</p>
<p className='font-semibold text-slate-700 text-sm'>
  {paySlip.month} {paySlip.year}
</p>        </div>

       
      </div>
       <div className='rounded-xl border border-slate-200 overflow-hidden mb-8'>
          <table className='w-full text-sm'>
            <thead>
              <tr >
                <th className='text-left px-3 py-4 text-xs text-slate-500 uppercase tracking-wider'>Description</th>
                <th className='text-right py-3 px-4 text-xs text-slate-500 uppercase tracking-wider '>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className='border-t border-slate-100'>
                <td className='py-3 px-4 text-slate-700'>Basic Salary</td>
                <td className='text-right py-3 px-4 text-slate-900 font-medium'>${paySlip.basicSalary?.toLocaleString()}</td>
              </tr>

               <tr className='border-t border-slate-100'>
                <td className='py-3 px-4 text-slate-700'>Allowances</td>
                <td className='text-right py-3 px-4 text-slate-900 font-medium'>+${paySlip.allowances?.toLocaleString()}</td>
              </tr>

               <tr className='border-t border-slate-100'>
                <td className='py-3 px-4 text-slate-700'>Deductions</td>
                <td className='text-right py-3 px-4 text-slate-900 font-medium'>-${paySlip.deductions?.toLocaleString()}</td>
              </tr>

               <tr className='border-t border-slate-100 bg-slate-50'>
                <td className='py-3 px-4 text-slate-700'>Net Salary</td>
                <td className='text-right py-3 px-4 text-slate-900 font-bold'>${paySlip.netSalary?.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className='text-center'>
          <button className='btn-primary print:hidden' onClick={()=>window.print()}>Print Payslip</button>
        </div>
    </div> 
  )
}

export default PrintPayslip
