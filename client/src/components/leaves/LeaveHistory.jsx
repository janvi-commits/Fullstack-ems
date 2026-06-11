import { th } from 'date-fns/locale'
import { Check, Loader2Icon, XIcon } from 'lucide-react'
import React, { useState } from 'react'
import { format } from 'date-fns'

const LeaveHistory = ({ isAdmin, leaves, onUpdate }) => {
    const [processing, setProcessing] = useState(null)

    const handleStatusUpdate = async (id, status) => {
        setProcessing(id)
    }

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
                            <th>Type</th>
                            <th>Date</th>
                            <th>Reason</th>
                            <th>Status</th>
                            {isAdmin && <th className='text-center'>Actions</th>}
                        </tr>
                    </thead>


                    <tbody>
                        {leaves.length === 0 ? (
                            <tr>
                                <td colSpan={isAdmin ? 6 : 4} className='text-center py-12 text-slate-400'>No leave applications found.</td>
                            </tr>
                        ) : (leaves.map((leave) => {
                            return (
                                <tr key={leave._id}>
                                    {isAdmin &&
                                        <td className='text-slate-900 font-medium'>
                                            {leave.employee?.firstName}
                                            {leave.employee?.lastName}
                                        </td>
                                    }

                                    <td>
                                        <span className='badge bg-slate-100 text-slate-600'>{leave.type}</span>
                                    </td>

                                    <td className=' text-slate-900 font-medium'>{format(new Date(leave.startDate), "MMM dd")} -  {format(new Date(leave.endDate), "MMM dd, yyyy")}</td>

                                    <td className=' text-slate-900 font-medium text-lg'>{leave.reason}</td>

                                    <td><span className={`text-2xl badge ${leave.status === 'APPROVED' ? "badge-success" : leave.status === 'REJECTED' ? "badge-danger" : "badge-warning "}`}>{leave.status}</span></td>

                                    {isAdmin && (
                                        <td>
                                            {leave.status === 'PENDING' && (
                                                <div className="flex justify-center gap-2">
                                                    <span>
                                                        {processing === leave._id ? (
                                                            <Loader2Icon className='w-4 h-4 animate-spin' />
                                                        ) : (
                                                            <div className="flex items-center gap-3">
                                                                <Check className='w-4 h-4 text-green-500' />
                                                                <XIcon className='w-4 h-4 text-red-500' />
                                                            </div>

                                                        )}
                                                    </span>
                                                </div>
                                            )}
                                        </td>
                                    )}

                                </tr>


                            )
                        }))}

                    </tbody>
                </table>
            </div>
        </>
    )
}

export default LeaveHistory
