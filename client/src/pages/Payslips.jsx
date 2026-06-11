import React, { useCallback, useEffect, useState } from 'react'
import { dummyEmployeeData, dummyPayslipData } from '../assets/assets'
import PayslipList from '../components/payslip/PayslipList'
import GeneratePayslipForm from '../components/payslip/GeneratePayslipForm'
import PrintPayslip from './PrintPayslip'

const Payslips = () => {

  const [Payslips, setPayslips] = useState([])
  const [loading, setLoading] = useState(true)
  const [employee, setEmployee] = useState(false)

 const isAdmin = true
  const fetchPaySlips = useCallback(async()=>{
 setPayslips(dummyPayslipData)
   setTimeout(()=>{
    setLoading(false)
   }, 1000);
  },[]) 
  

  useEffect(()=> {
      fetchPaySlips()
  }, [fetchPaySlips])

  useEffect(()=> {
    if(isAdmin) setEmployee(dummyEmployeeData)
  },[isAdmin])
  return (
  <>
  <div className='animate-fade-in'>
 <div>
  <div>
    <h1 className='page-title'>Payslips</h1>
    <p className='page-subtitle'>{isAdmin? "Generate and manage payslips" : "your payslip history"}</p>
  </div>
  {isAdmin && <GeneratePayslipForm employee={employee} onSuccess={fetchPaySlips}/>}
 </div>
 <p>payslip list</p>
  </div>
  <PayslipList isAdmin={isAdmin} payslips={Payslips}/>
  </>
  )
}

export default Payslips
