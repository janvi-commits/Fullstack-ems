
import React from 'react'
import { format, isValid } from 'date-fns'

const AttendanceHistory = ({ history = [] }) => {

    const getStatusBadge = (status) => {
        switch (status) {
            case "PRESENT":
                return "badge-success";

            case "LATE":
                return "badge-warning";

            case "ABSENT":
                return "badge-danger";

            default:
                return "";
        }
    };

    const formatTime = (time) => {
        if (!time) return "-";

        const date = new Date(time);

        return isValid(date) ? format(date, "hh:mm a") : "-";
    };

    return (
        <div className='overflow-hidden'>

            <div className='px-6 py-4 border-b border-slate-100'>
                <h3 className='font-semibold text-slate-900'>
                    Recent Activity
                </h3>
            </div>

            <div className='overflow-x-auto'>

                <table className='table-modern w-full'>

                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Check In</th>
                            <th>Check Out</th>
                            <th>Working Hrs</th>
                            <th>Day Type</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>

                        {history.length === 0 ? (

                            <tr>
                                <td
                                    colSpan={6}
                                    className='text-center py-8 text-slate-500'
                                >
                                    No attendance records found.
                                </td>
                            </tr>

                        ) : (

                            history.map((record) => {

                                const recordDate = new Date(record.date);

                                return (
                                    <tr key={record._id}>

                                        <td className='text-slate-900 font-medium'>
                                            {isValid(recordDate)
                                                ? format(recordDate, "MMM dd, yyyy")
                                                : "-"
                                            }
                                        </td>

                                        <td className='py-6 px-4 text-slate-900 font-medium'>
                                            {formatTime(record.checkIn)}
                                        </td>

                                        <td className='text-slate-900 font-medium'>
                                            {formatTime(record.checkOut)}
                                        </td>

                                        <td>
                                            {record.workingHrs != null
                                                ? `${Math.floor(record.workingHrs)}h ${Math.round((record.workingHrs % 1) * 60)}m`
                                                : "-"
                                            }
                                        </td>

                                        <td>
                                            {record.dayType && record.dayType !== "-"
                                                ? (
                                                    <span className={`badge ${getStatusBadge(record.status)}`}>
                                                        {record.dayType}
                                                    </span>
                                                )
                                                : "-"
                                            }
                                        </td>

                                        <td>
                                            <span className={`badge ${getStatusBadge(record.status)}`}>
                                                {record.status || "-"}
                                            </span>
                                        </td>

                                    </tr>
                                )
                            })

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    )
}

export default AttendanceHistory
