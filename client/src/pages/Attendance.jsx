import React, { useEffect, useState } from 'react'
import CheckInButton from '../components/attendance/CheckInButton'
import AttendanceStats from '../components/attendance/AttendanceStats'
import AttendanceHistory from '../components/attendance/AttendanceHistory'
import api from '../api/axios'
import toast from 'react-hot-toast'

const Attendance = () => {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [isDeleted, setIsDeleted] = useState(false)

  const fetchData = async() => {

    try {
      const res = await api.get('/attendance')
      const json = res.data;
      setHistory(json.history || []);
        console.log("FULL RESPONSE:", json);
console.log("HISTORY:", json.history);
      if(json.employee?.isDeleted) setIsDeleted(true)
    } catch (error) {
      toast.error(error?.response?.data || error?.message)
    }finally{
      setLoading(false);  
    }

  }

useEffect(() => {
  fetchData();

  const interval = setInterval(() => {
    fetchData();
  }, 60 * 1000); // Every 1 minute

  return () => clearInterval(interval);
}, []);

  // if(loading) return <Loa/>

  const today = new Date()
  today.setHours(0,0,0,0)
  const todayRecord = history.find((r) => new Date(r.date).toDateString() === today.toDateString())

  console.log("TODAY:", today.toDateString());

history.forEach((r) => {
  console.log("RECORD DATE:", new Date(r.date).toDateString());
});

console.log("TODAY RECORD:", todayRecord);
  return (
    <div className='animate-fade-in'>
      <div className="page-header">
        <h1 className="page-title">
          Attendance
        </h1>
        <p className='text-[15px] text-gray-500'>Track your work hours and daily check-ins</p>
      </div>
    
    {isDeleted ? (
      <div className='mb-8 p-6 bg-rose-50 border border-rose-200 rounded-2xl text-center'>
        <p className='text-rose-600'>
          You can no longer clock in or out because your employee records have been marked as deleted. 
        </p>
      </div>
    ) : (
      <CheckInButton todayRecord={todayRecord} onAction={fetchData}/>
    )}
     <AttendanceStats history={history}/>
    <AttendanceHistory history={history}/>
    </div>
  )
}

export default Attendance
