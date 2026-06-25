import React, { useEffect, useState } from 'react'
import { dummyLeaveData } from '../assets/assets'
import LeaveHistory from '../components/leaves/LeaveHistory'
import { PalmtreeIcon, ThermometerIcon, UmbrellaIcon, PlusIcon} from 'lucide-react'
import ApplyLeaveModal from '../components/leaves/ApplyLeaveModal'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'

const Leave = () => {
  const {user} = useAuth()
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState()
  const [showModal, setShowModal] = useState(false)
  const [isDeleted, setIsDeleted] = useState(false)
  const isAdmin = user?.role === "ADMIN";

  const fetchLeaves = async () => {
    // setLeaves(dummyLeaveData)
    // setTimeout(()=>{
    //   setLoading(false);
    // }, 1000)
    try {
      const res = await api.get('/leaves')
      setLeaves(res.data.data || [])
      if(res.data.employee?.isDeleted) setIsDeleted(true)
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message) 
    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{
fetchLeaves()
  }, [fetchLeaves])

   
  const approvedLeaves = leaves.filter((l) => l.status === 'APPROVED');
  const sickLeave = approvedLeaves.filter((l)=> l.type === 'SICK').length;
  const causalLeave = approvedLeaves.filter((l)=> l.type === 'CASUAL').length;
  const annualLeave = approvedLeaves.filter((l)=> l.type === 'ANNUAL').length;

  const leaveStats = [
    {label:"Sick Leave", value:sickLeave, icon:ThermometerIcon},
    {label:"Causal Leave", value:causalLeave, icon:UmbrellaIcon},
    {label:"Annual Leave", value:annualLeave, icon:PalmtreeIcon}
  ]
  return (
   <>
   <div className='animate-fade-in'>
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8'>
          <div>
            <h1 className='text-xl font-medium'>Leave Management</h1>
            <p className='text-sm text-gray-500'>{isAdmin? 'Manage Leave Applications' : 'your leave history and request'}</p>
          </div>

          {!isAdmin && !isDeleted && (
            <button type="button" onClick={() => setShowModal(true)} className='btn btn-primary flex items-center gap-2 w-full sm:w-auto justify-center'>
              <PlusIcon className="w-4 h-4"/> Apply for leave
            </button>
          )}
      </div>
   </div>

{!isAdmin && (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-8">
    {leaveStats.map((s) => (
      <div
        key={s.label}
        className="card card-hover p-5 sm:p-6 flex items-center gap-4 relative overflow-hidden group"
      >

        {/* left accent bar */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-500/70 group-hover:bg-indigo-500/70" />

        {/* icon */}
        <div className="p-3 bg-slate-100 rounded-lg group-hover:bg-indigo-50 transition-colors duration-200">
          <s.icon className="w-5 h-5 text-slate-500 group-hover:text-indigo-600 transition-colors duration-200" />
        </div>

        {/* text */}
        <div>
          <p className="text-sm text-slate-500">{s.label}</p>
          <p className="text-lg font-bold text-slate-900 tracking-tight">
            {s.value}{" "}
            
            <span className="text-sm font-normal text-slate-400">
              taken
            </span>
          </p>
        </div>

      </div>
    ))}
  </div>
)}
<LeaveHistory isAdmin={isAdmin} onUpdate={fetchLeaves} leaves={leaves}/>
<ApplyLeaveModal open={showModal} onClose={()=>setShowModal(false)} onSuccess={fetchLeaves}/>
   </>
  )
}

export default Leave
