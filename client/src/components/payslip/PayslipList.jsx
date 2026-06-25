import React from 'react'
import { Download } from 'lucide-react'

const PayslipList = ({ payslips, isAdmin }) => {
  console.log("PAYSLIPS", payslips);
  return (
    <>
     <div className='overflow-x-auto mb-5'>
        <table className='table-modern'>
          <thead>
            <tr>
              {isAdmin && <th>Employee</th>}
              <th>Period</th>
              <th>Basic Salary</th>
              <th>Net Salary</th>
              <th className='text-center'>Actions</th>
            </tr>
          </thead>

          <tbody>
            {payslips.length === 0 ? (
              <tr>
                <td
                  colSpan={isAdmin ? 5 : 4}
                  className='text-center py-12 text-slate-400'
                >
                  No payslips found.
                </td>
              </tr>
            ) : (
              payslips.map((payslip) => (
                <tr key={payslip._id}>
                  {isAdmin && (
                    <td className='text-black-900 font-medium text-2xl'>
                      {payslip.employee?.firstName}{" "}
                      {payslip.employee?.lastName}
                    </td>
                  )}

                  <td className='text-slate-500'>
                    {payslip.month} {payslip.year}
                  </td>

                  <td className='text-slate-900 font-medium'>
                    ₹{payslip.basicSalary?.toLocaleString()}
                  </td>

                  <td className='text-slate-900 font-bold'>
                    ₹{payslip.netSalary?.toLocaleString()}
                  </td>

                  <td className='text-center'>
                    <button
                      onClick={() =>
                        window.open(`/print/payslips/${payslip._id}`, "_blank")
                      }
                      className='inline-flex items-center px-3 py-1.5 text-xs font-medium rounded text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors ring-1 ring-blue-600/10'
                    >
                      <Download className='w-3 h-3 mr-1' />
                      Download
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    
    </>
  )
}

export default PayslipList