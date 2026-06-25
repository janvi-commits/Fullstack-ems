import React, { useCallback, useEffect, useState } from 'react'
import { dummyEmployeeData, DEPARTMENTS } from '../assets/assets'
import { Plus, Search, X } from 'lucide-react';
import EmployeeCard from '../components/EmployeeCard';
import EmployeeForm from '../components/EmployeeForm';
import api from '../api/axios';


const Employees = () => {

  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [selectDept, setSelectDept] = useState("")
  const [editEmployee, setEditEmployee] = useState()
  const [showModal, setShowModal] = useState()

  const fetchEmployees = useCallback(async () => {
  //   setEmployees(dummyEmployeeData.filter((emp) => (selectDept ? emp.department === selectDept : emp)))
  //  setTimeout(()=>{
  //   setLoading(false)
  //  }, 1000)

  try {
    const url = selectDept ? `employees?department=${selectDept}` : "/employees"
    const res = await api.get(url)
    setEmployees(res.data)
  } catch (error) {
    console.error("Failed to fetch employees")
  } finally{
    setLoading(false)
  }
  }, [selectDept])

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees])

  
   const filteredEmp = employees.filter((emp) => (`${emp.firstName} ${emp.lastName} ${emp.position}`.toLowerCase().includes(search.toLowerCase())))
  return (
    <>
      <div className='animate-fade-in'>
        {/* header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className='page-title'>Employee</h1>
            <p className='page-subtitle'>Manage your team members</p>
          </div>

          <button onClick={() => setShowModal(true)} className='p-3 text-white text-sm bg-indigo-500 flex items-center gap-1 rounded-md'>
            <Plus size={15} /> Add Employee
          </button>
        </div>
        {/* serach bar */}
        <div className='flex flex-col sm:flex-row gap-5 mb-6'>
          <div className='relative flex-1'>
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input type="text" placeholder='Seach Employees...' className='w-full pl-10' onChange={(e) => setSearch(e.target.value)} value={search} />
          </div>
          <select value={selectDept} onChange={(e) => setSelectDept(e.target.value)} className='max-w-40'>
            <option value="All Departments">All Departments</option>
            {DEPARTMENTS.map((department) => (
              <option key={department} value={department}>{department}</option>
            ))}
          </select>
        </div>

        {/* employee cards */}

        {
          loading ? (
            <div className='flex justify-center p-12'>
              <div className='animate-spin h-8 w-8 border-2 border-indigo-600 border-t-transparent rounded-full'>

              </div>
            </div>
          ) : (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5'>
              {filteredEmp.length === 0 ? (
                <p className='col-span-full text-center py-16 text-slate-400 bg-white rounded-2xl border border-dashed border-slate-200'>No employees Found.</p>
              ) : filteredEmp.map((emp) => (
                <EmployeeCard key={emp.id} employee={emp} onDelete={fetchEmployees} onEdit={(e) => setEditEmployee(e)} />
              ))}
            </div>
          )
        }
      </div>

      {/* create employee modal */}
      {showModal && (
        <div
          className='fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto'
          onClick={() => setShowModal(false)}
        >

          <div
            className='relative bg-white rounded-2xl shadow-2xl w-full max-w-xl my-4 animate-fade-in'
            onClick={(e) => e.stopPropagation()}
          >
            <div className='flex items-center justify-between p-6 pb-0'>

              <div>
                <h2 className='text-lg font-semibold text-slate-900'>
                  Add new employee
                </h2>

                <p className='text-sm text-slate-500 mt-0.5'>
                  Create a user account and employee profile
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className='p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600'
              >
                <X />
              </button>
              </div>

              <div className='p-6'>

                <EmployeeForm
                  OnSuccess={() => {
                    setShowModal(false)
                    fetchEmployees()
                  }}
                  OnCancel={() => setShowModal(false)}
                />
              </div>
            </div>

          </div>
      )}

      {/* Edit employee modal */}
      {editEmployee && (
        <div
          className='fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto bg-black/80'
          onClick={() => setEditEmployee(null)}
        >

          <div
            className='relative bg-white rounded-2xl shadow-2xl w-full max-w-xl my-4 animate-fade-in'
            onClick={(e) => e.stopPropagation()}
          >

            <div className='flex items-center justify-between p-6 pb-0'>

              <div>
                <h2 className='text-lg font-semibold text-slate-900'>
                  Edit Employee
                </h2>

                <p className='text-sm text-slate-500 mt-0.5'>
                  Update Employee details
                </p>
              </div>

              <button
                onClick={() => setEditEmployee(null)}
                className='p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600'
              >
                <X />
              </button>

            </div>

            <div className='p-6'>
              <EmployeeForm initialData={editEmployee}
                OnSuccess={() => {
                  setEditEmployee(null)
                  fetchEmployees();
                }} OnCancel={() => setEditEmployee(null)} />
            </div>

          </div>

        </div>
      )}
    </>
  )
}

export default Employees
