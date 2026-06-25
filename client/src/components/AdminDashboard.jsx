import React from 'react'
import { UsersIcon, Building2Icon, CalendarIcon, FileTextIcon } from 'lucide-react';
import { Link } from "react-router-dom";
import AttendanceChart from './AttendanceChart';
import DepartmentChart from './DepartmentChart';
const AdminDashboard = ({data}) => {
const stats = [
    {
        icon:UsersIcon,
        value:data.totalEmployees,
        label:"Total Employees",
        description:"Active workforce"
    },
       {
        icon:Building2Icon,
        value:data.totalDepartments,
        label:"Departments",
        description:"Organisation unit"
    },
       {
        icon:CalendarIcon,
        value:data.todayAttendance,
        label:"Total Employees",
        description:"Checked in today"
    },
       {
        icon:FileTextIcon,
        value:data.pendingLeaves,
        label:"Pending Leaves",
        description:"Awaiting approval"
    },
    
]
const activities = [
  "Sonam checked in",
  "Rahul applied for leave",
  "Payslip generated",
  "New employee added"
];
  return (
   <>
      <div className='animate-fade-in '>
      <div className="page-header">
        <h1 className='page-title'>
           Dashboard
        </h1>
        <p className='text-[15px] text-gray-500'>Welcome back, Admin - here's your overview</p>
      </div>
    </div>

    <div className='grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 mb-8'>
        {stats.map((stat)=>(
          <div
  key={stat.label}
  className="card card-hover p-5 sm:p-6 relative overflow-hidden group flex items-center justify-between"
>
  {/* left bar */}
  <div className="absolute left-0 top-0 bottom-0 w-1 rounded-r-full bg-slate-500/70 group-hover:bg-slate-600" />

  {/* content */}
  <div className="pl-4">
    <p className="text-sm font-medium text-slate-700">
      {stat.label}
    </p>

    <p className="text-xl font-bold text-slate-900 mt-1">
      {stat.value}
    </p>
  </div>

  {/* icon */}
  <div className= 'h-7 w-7 flex items-center justify-center rounded-md bg-slate-200'>
 <stat.icon className="w-4 h-4 text-slate-500 "   />
  </div>
 
</div>
        ))}
    </div>

    {/*  */}

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

  <div className="xl:col-span-2">
    <AttendanceChart/>
  </div>

  <div>
    <DepartmentChart/>
  </div>

</div>

<div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">

<div className="card p-5">
  <h3 className="font-semibold mb-4">
    Recent Activities
  </h3>

  {activities.map((item, i) => (
    <div
      key={i}
      className="border-b py-3"
    >
      {item}
    </div>
  ))}
</div>

<div className="card p-5">
  <h3 className="font-semibold mb-4">
    Quick Actions
  </h3>

  <div className="space-y-3">

    <Link
      to="/employees"
      className="btn-primary w-full"
    >
      Add Employee
    </Link>

    <Link
      to="/leave"
      className="btn-secondary w-full"
    >
      Approve Leaves
    </Link>

    <Link
      to="/payslips"
      className="btn-secondary w-full"
    >
      Generate Payslip
    </Link>

  </div>
</div>

</div>

   </>
  )
}

export default AdminDashboard
