import React, { useState } from 'react'
import {Loader2, Save, User} from 'lucide-react'
import api from '../../api/axios';

const ProfileForm = ({initialData, onSuccess}) => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async(e) => {
      e.preventDefault()
      setError("")
      setMessage("")

      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData.entries())
      try {
        await api.post('/profile', formData)
        setMessage("Profile updated successfully")
        onSuccess?.()
      } catch (error) {
        setError(error?.response?.data?.error || error.message);
      }finally{
        setLoading(false)
      }
    }
  return (
    <form onSubmit={handleSubmit} className='card p-2 sm:p-6 mb-6'>
        <h2 className='text-base font-medium text-slate-900 mb-6 pb-6 border-b border-slate-100 flex items-center gap-2'>
           <User className='w-5 h-5 text-slate-400'/>Public Profile
        </h2>

       {error && (
  <div className='bg-emerald-50 text-red-700 p-4 rounded-xl text-sm border border-red-200 mb-6 flex items-start gap-3'>
    
    <div className='w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0' />

    <span>
      {error}
    </span>

  </div>
)}

        {message && (
  <div className='bg-emerald-50 text-emerald-700 p-4 rounded-xl text-sm border border-emerald-200 mb-6 flex items-start gap-3'>
    
    <div className='w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0' />

    <span>
      {message}
    </span>

  </div>
)}
<div className='flex gap-5 w-full justify-around mb-3'>
        <div className='w-1/2'>
          <label className='block text-sm font-medium text-slate-700'>Name</label>
          <input disabled value={`${initialData?.firstName || ""} ${initialData.lastName || ""} `}className='bg-slate-50 text-slate-400 cursor-not-allowed' />
        </div>

          <div className='w-1/2'>
          <label className='block text-sm font-medium text-slate-700'>Email</label>
          <input disabled value={initialData.email} className='bg-slate-50 text-slate-400 cursor-not-allowed' />
        </div>
</div>
          <div className='sm:col-span-2 mb-3'>
          <label className='block text-sm font-medium text-slate-700'>Position</label>
          <input disabled value={initialData.position} className='bg-slate-50 text-slate-400 cursor-not-allowed' />
        </div>

          <div>
          <label className='block text-sm font-medium text-slate-700'>Bio</label>
         <textarea disabled={initialData.isDeleted} name="bio" defaultValue={initialData.bio  ||  ''} placeholder='Write a breif bro...' className={`resize-none ${initialData.isDeleted ? "bg-slate-50 text-slate-400 cursor-not-allowed" : ""}`}></textarea>
         <p className='text-sm'>This will be displayed on your profile</p>
        </div>

        {initialData.isDeleted ? (
          <div className="pt-2">
            <div className='p-4 bg-rose-50 border border-rose-200 rounded-xl text-center'>
              <p className='text-rose-600 fot-medium tracking-tight'>Account Deactivated</p>
              <p>You can no longer update your profile.</p>
            </div>
          </div>
        ) : (
          <div className="flex justify-end pt-2">
            <button type="submit" disabled={loading} className='btn-primary flex items-center gap-2 justify-end w-full sm:w-auto'>{loading? <Loader2/> : <Save className='w-4 h-4'/>} Save Changes </button>
          </div>
        )}
    </form>
  )
}

export default ProfileForm
