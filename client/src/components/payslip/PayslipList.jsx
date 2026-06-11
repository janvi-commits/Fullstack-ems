import React from 'react'
import {format} from 'date-fns'
import { Download } from 'lucide-react'
import PrintPayslip from '../../pages/PrintPayslip'

const PayslipList = ({payslips, isAdmin}) => {
    return (
    <>
    <div className='overflow hidden'>
        <div className='px-6 py-4 border-b border-slate-100'>
            <h3>Recent Activity</h3>
        </div>

    </div>
        <div className='overflow-x-auto'>
            <table className='table-modern'>
                <thead>
                    <tr>
                        {isAdmin && <th>Employee</th>}
                        <th>Period</th>
                        <th>Basic Salary</th>
                        <th>Net Salary</th>
                        {isAdmin && <th className='text-center'>Actions</th>}
                        </tr>
                </thead>
                <tbody>
                    {payslips.length === 0 ? (
                        <tr>
                        <td colSpan={isAdmin ? 5 : 4} className='text-center py-12 text-slate-400'>No payslips found.</td>
                        </tr>)
                        : (payslips.map((payslip) => {
                        return (
                            <tr key={payslip._id}>
                                {isAdmin &&
                                <td className='text-slate-900 font-medium'>
                                    {payslip.employee?.firstName}
                                    {payslip.employee?.lastName}
                                </td>
                                }

                                <td className='text-slate-500'>
                                    {format(new Date(payslip.year, payslip.month-1), "MMMM yyyy")} 
                                </td>

                                <td className=' text-slate-900 font-medium'>{payslip.basicSalary?.toLocaleString()}</td>

                                <td className=' text-slate-900 font-medium'>{payslip.netSalary?.toLocaleString()}</td>

                                <td className='text-center'>
                                <button onClick={()=>window.open(`/print/payslips/${payslip._id}`)} className='inline-flex items-center px-3 py-1.5 text-xs font-medium rounded text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors ring-1 ring-blue-600/10'><Download className="w-3 h-3 mr-1"/>Download</button></td>


                                </tr>
                                )
                        }))}
                         <PrintPayslip/>
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default PayslipList
