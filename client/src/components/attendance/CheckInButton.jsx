import { Loader2Icon, LogOutIcon, LogInIcon } from 'lucide-react'
import React, { useState } from 'react'
import api from '../../api/axios'
import toast from 'react-hot-toast'

const CheckInButton = ({ todayRecord, onAction }) => { // Component name Capital rakha hai (Good practice)
    const [loading, setLoading] = useState(false)
// console.log("todayRecord:", todayRecord);
    const handleAttendance = async () => {
        console.log("reached at handle attendance");
        setLoading(true);
        try {
            const storedToken = localStorage.getItem("token");
            
            await api.post('/attendance', {}, {
                headers: {
                    Authorization: `Bearer ${storedToken}` 
                }
            })
            onAction()
            toast.success("Attendance updated successfully");
        } catch (error) {
            toast.error(error?.response?.data?.error || error.message)
        } finally {
            setLoading(false) 
        }
    }

    if (todayRecord?.checkOut) {
        return (
            <div className='absolute bottom-3 right-3 p-4 bg-slate-50 border border-slate-100 rounded-xl text-center shadow-sm'>
                <h3 className='font-semibold text-slate-800 text-[15px]'>Work day completed</h3>
                <p className='text-xs text-slate-500'>See you tomorrow!</p>
            </div>
        )
    }

    const isCheckedIn = !!todayRecord?.checkIn;

    return (
        <div className='absolute bottom-3 right-3 flex flex-col z-10'>
            <button 
                onClick={handleAttendance} 
                disabled={loading} 
                className={`flex justify-between items-center gap-3 p-3 rounded-xl text-white shadow-md transition-all duration-200
                    ${isCheckedIn ? "from-slate-700 to-slate-900 bg-gradient-to-b hover:from-slate-800 hover:to-slate-950" : "from-indigo-600 to-indigo-700 bg-gradient-to-b hover:from-indigo-700 hover:to-indigo-800"}`}
            >
                {loading ? (
                    <Loader2Icon className='size-6 animate-spin' />
                ) : isCheckedIn ? (
                    <LogOutIcon className='size-5' />
                ) : (
                    <LogInIcon className='size-5' />
                )}

                <div className='relative flex flex-col items-start text-left'>
                    <h2 className='text-[15px] font-medium leading-tight'>
                        {loading ? "Processing..." : isCheckedIn ? "Clock Out" : "Clock In"}
                    </h2>
                    <p className='text-[11px] opacity-80 leading-none mt-0.5'>
                        {isCheckedIn ? 'click to end your shift' : 'start your work today'}
                    </p>
                </div>
            </button>
        </div>
    )
}

export default CheckInButton;