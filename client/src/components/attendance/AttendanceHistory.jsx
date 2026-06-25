import React from 'react'
import { format } from 'date-fns'
import { getDayTypeDisplay } from '../../assets/assets' 

const AttendanceHistory = ({ history }) => {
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
                <th>Date</th>
                <th>Check in </th>
                <th>Check out</th>
                <th>Working hrs</th>
                <th>Day type</th>
                <th>Status</th>
            </thead>
                <tbody>
                    {history.length === 0 ? (
                    <tr>
                        <td>No records found.</td>
                    </tr>
                    ) : (history.map((record) => {
                    return (
                        <tr key={record._id}>
                            <td className='text-slate-900 font-medium'>{format(new Date(record.date), "MMM dd, yyyy")}</td>

                            <td className='py-6 px-4 text-slate-900 font-medium'>{record.checkIn ? format(new Date(record.checkIn), "hh:mm a") : "-"}</td>

                            <td className=' text-slate-900 font-medium'>{record.checkOut ? format(new Date(record.checkOut), "hh:mm a") : "-"}</td>

                            <td>
                            {record.workingHrs != null
                            ? `${Math.floor(record.workingHrs)}h ${Math.round((record.workingHrs % 1) * 60)}m`
                                : "-"
                            }</td>
                            <td>
                            {record.dayType && record.dayType !== '-' ? (
                            <span className={`badge ${record.status === 'PRESENT' ? 'badge-success' : ''}`}>
                            {record.dayType}</span>) : ("-")}</td>
                            
                            <td>
                            <span className={`badge ${record.status === 'PRESENT' ? 'badge-success' : 'badge-warning'}`}>
                            {record.status}</span>
                            </td>
                        </tr>
                        )
                        }))}

                    </tbody>
                </table>
            </div>
        </>
    )
}

export default AttendanceHistory
