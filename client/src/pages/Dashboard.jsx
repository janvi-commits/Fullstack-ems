import React, { useEffect, useState } from 'react'
import { dummyEmployeeDashboardData } from '../assets/assets'
import { dummyAdminDashboardData } from '../assets/assets'
import EmployeeDashboard from '../components/EmployeeDashboard'
import AdminDashboard from '../components/AdminDashboard'
import toast from 'react-hot-toast'
import api from '../api/axios'

const Dashboard = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

 useEffect(()=>{
  
    api.get("/dashboard")
    .then((res) => setData(res.data))
      .catch((err) => toast.error(err.response?.data?.error || err?.message))
      .finally(()=>setLoading(false))
 }, [])

 if(loading) return <p>Loading</p>
 if(!data) return <p className='text-center text-slate-500 py-12'>Failed to load data</p>
 if(data.role === 'ADMIN'){
return <AdminDashboard data={data}/>
 }else{
  return <EmployeeDashboard data={data}/>
 }
  return (
    <div>
      hh
    </div>
  )
}

export default Dashboard


