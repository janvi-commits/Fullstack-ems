import { AlertCircleIcon, Calendar1Icon, Clock } from 'lucide-react'
import React, { useState } from 'react'

const AttendanceStats = ({history}) => {
  const totalPresent = history.filter((h)=>h.status==="PRESENT" || h.status==="LATE").length

    const totalLateDays = history.filter((h)=> h.status==="LATE").length
    const stats = [
        {label:"Days Present", value:totalPresent, icon:Calendar1Icon},
        {label:"Late Arrivals", value:totalLateDays, icon:AlertCircleIcon},
        {label:"Avg. working hrs", value:"8.5 hrs", icon:Clock}
    ]
  return (
<div className='grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-8'>
  {stats.map((stat) => (
    <div
      key={stat.label}
      className='card card-hover sm:p-6 flex p-4 items-center relative overflow-hidden group'
    >

      {/* Left Line */}
      <div className='absolute left-0 top-0 h-full w-1 bg-slate-500'></div>

      {/* Content */}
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
