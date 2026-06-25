import React, { useCallback, useEffect, useState } from 'react'
import { dummyEmployeeData, dummyPayslipData } from '../assets/assets'
import PayslipList from '../components/payslip/PayslipList'
import GeneratePayslipForm from '../components/payslip/GeneratePayslipForm'
import PrintPayslip from './PrintPayslip'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'

const Payslips = () => {

  const [payslips, setPayslips] = useState([])
  const [loading, setLoading] = useState(true)
  const [employee, setEmployee] = useState(false)

  const {user} = useAuth();
 const isAdmin = user?.role === "ADMIN";
 console.log(isAdmin);
  const fetchPaySlips = useCallback(async()=>{
    console.log("FETCH PAYSLIPS CALLED")
  try {
    const res = await api.get('/payslip');
      console.log("PAYSLIP RESPONSE:", res.data.data);
  setPayslips(res.data.data || []);

  } catch (error) {
    console.log(error)
    toast.error(error?.response?.data?.error || error.message);
  }
  },[]) 
  
useEffect(() => {
  fetchPaySlips()
}, [])

  useEffect(()=> {
    if(isAdmin)
api.get('/employees')
.then((res) => {
   setEmployee(
      res.data.filter((e) => !e.isDeleted)
    
   );
 
})
    .catch((error) => console.log(error))
  }, [isAdmin]) 

  return (
  <>
  <div className='animate-fade-in'>
 <div className='flex justify-between items-center mb-5'>
  <div>
    <h1 className='page-title'>Payslips</h1>
    <p className='font-light text-sm'>{isAdmin? "Generate and manage payslips" : "your payslip history"}</p>
  </div>
  <div className="flex justify-end">
  {isAdmin && <GeneratePayslipForm employee={employee} onSuccess={fetchPaySlips}/>}

  </div>
 </div>
   <PayslipList isAdmin={isAdmin} payslips={payslips}/>
  </div>

  </>
  )
}

export default Payslips
