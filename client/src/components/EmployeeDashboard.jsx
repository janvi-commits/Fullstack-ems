import { DollarSignIcon, CalendarIcon, FileTextIcon, ArrowRightIcon } from 'lucide-react';
import {Link} from 'react-router-dom'

const EmployeeDashboard = ({data}) => {
    const emp = data.employee;

    const cards = [
        {
            icon:CalendarIcon,
            value:data.currentMonthAttendance,
            title:"Days Present",
            subtitle:"This month",

        },
        {
            icon:FileTextIcon,
            value:data.pendingLeaves,
            title:"Pending Leaves",
            subtitle:"Awaiting Approval",
        },
        {
            icon:DollarSignIcon,
            value:data.latestPaySlip ? `${data.latestPaySlip.netSalary?.toLocaleString()}`:  "N/A",
            title:"LatestPayslip",
            subtitle:"Most recent payout"
        }
    ]
  return (
    <>

    <div className='animate-fade-in '>
      <div className="page-header">
        <h1 className='page-title'>
            Welcome, {emp?.firstName}
        </h1>
        <p className='text-[15px] text-gray-500'>{emp?.position} - {emp?.department}</p>
      </div>
    </div>

    <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-8'>
        {cards.map((card, index)=>(
          <div
  key={index}
  className="card card-hover p-2 sm:p-6 relative overflow-hidden group flex items-center justify-between"
>
  {/* left bar */}
  <div className="absolute left-0 top-0 bottom-0 w-1 rounded-r-full bg-slate-500/70 group-hover:bg-indigo-900" />

  {/* content */}
  <div className="pl-4">
    <p className="text-sm font-medium text-slate-700">
      {card.title}
    </p>

    <p className="text-xl font-bold text-slate-900 mt-1">
      {card.value}
    </p>
  </div>

  {/* icon */}
  <card.icon className="w-5 h-5 text-slate-500" />
</div>
        ))}
    </div>

<div className='flex gap-5 sm:flex-row'>
    <Link to="/attendance" className=" inline-flex items-center justify-center gap-2 bg-indigo-500 p-3 rounded-xl text-white text-sm">
    Mark Attendance <ArrowRightIcon className='w-4 h-4'/>
    </Link>

    <Link to="/leave" className='btn-secondary text-center'>Apply for leave</Link>
</div>
        </>
  )
}

export default EmployeeDashboard

