import { Loader2Icon, LogOutIcon, LogInIcon } from 'lucide-react'
import React, { useState } from 'react'

const checkInButton = ({ todayRecord, fetchData }) => {
    const [loading, setLoading] = useState(false)

    const handleAttendance = async () => {
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
        }, 1000)
    }

    if (todayRecord?.checkout) {
        return <div>
            <h3>Work day completed</h3>
            <p>See you tomorrow </p>
        </div>
    }

    const isCheckedIn = !!todayRecord?.isCheckedIn
    return (
        <div className='absolute bottom-3 right-3 flex flex-col z-1'>
            <button onClick={handleAttendance} disabled={loading} className={`  flex justify-between items-center gap-3 p-3 rounded-xl bg-linear-to-b text-white  
                ${isCheckedIn ? "from-slate-700 to-slate-900" : "from-indigo-600 to-indigo-700"}`}>{loading ? <Loader2Icon className='size-6 animate-spin' /> : isCheckedIn ? <LogOutIcon className='' /> : <LogInIcon className='size-5' />}
           

            <div className='relative flex flex-col items-center text-center'>
                <h2 className='text-[15px] font-medium mb-1'>{loading ? "Processing..." : isCheckedIn ? "Clock Out" : "ClockIn"}</h2>
                <p className='text-[11px] opacity-80'>{isCheckedIn ? 'click to end your shift' : 'start your work today'}</p>
            </div>
             </button>
        </div>
    )
}

export default checkInButton
