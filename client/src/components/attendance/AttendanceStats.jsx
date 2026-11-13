
import React from 'react'
import { AlertCircle, CalendarDays, Clock } from 'lucide-react'

const AttendanceStats = ({ history = [] }) => {

    const totalPresent = history.filter(
        (h) => h.status === "PRESENT" || h.status === "LATE"
    ).length;

    const totalLateDays = history.filter(
        (h) => h.status === "LATE"
    ).length;

    // Only completed records with valid working hours
    const validWorkingRecords = history.filter(
        (h) => typeof h.workingHrs === "number" &&
               Number.isFinite(h.workingHrs) &&
               h.workingHrs >= 0
    );

    const avgWorkingHrs = validWorkingRecords.length
        ? validWorkingRecords.reduce(
            (total, h) => total + h.workingHrs, 0
        ) / validWorkingRecords.length
        : 0;

    const hours = Math.floor(avgWorkingHrs);
    const minutes = Math.round((avgWorkingHrs % 1) * 60);

    const stats = [
        {
            label: "Days Present",
            value: totalPresent,
            icon: CalendarDays
        },
        {
            label: "Late Arrivals",
            value: totalLateDays,
            icon: AlertCircle
        },
        {
            label: "Avg. Working Hrs",
            value: validWorkingRecords.length
                ? `${hours}h ${minutes}m`
                : "N/A",
            icon: Clock
        }
    ];

    return (
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-8'>

            {stats.map((stat) => (
                <div
                    key={stat.label}
                    className='card card-hover sm:p-6 flex p-4 items-center relative overflow-hidden group'
                >
                    <div className='absolute left-0 top-0 h-full w-1 bg-slate-500'></div>

                    <div className='flex items-center gap-4 w-full pl-2'>

                        <div className='p-2 rounded-lg bg-slate-100 group-hover:bg-indigo-50 transition-colors duration-200'>
                            <stat.icon className='w-5 h-5 text-slate-500 group-hover:text-indigo-600 transition-colors duration-200' />
                        </div>

                        <div>
                            <p className='text-sm text-slate-500'>
                                {stat.label}
                            </p>

                            <p className='text-lg font-bold text-slate-900 tracking-tight'>
                                {stat.value}
                            </p>
                        </div>

                    </div>
                </div>
            ))}

        </div>
    )
}

export default AttendanceStats
