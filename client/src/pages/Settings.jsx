import React, { useEffect, useState } from 'react'
import { dummyProfileData } from '../assets/assets'
import { Lock } from 'lucide-react'
import ProfileForm from '../components/profile/ProfileForm'
import ChangePasswordModal from '../components/profile/ChangePasswordModal'

const Settings = () => {

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showPasswordModal, setShowPasswordModal] = useState(false)

  const fetchProfile = async() => {
    setProfile(dummyProfileData)
    setTimeout(()=>{
      setLoading(false);
    }, 1000)
  }

  useEffect(() => {
    fetchProfile()
  })
  return (
   <>
<div className='animate-fade-in'>
<div className="page-header">
  <h1 className='page-title'>Setting</h1>
  <p className="page-subtitle">Manage and account and prefrences</p>
</div>


{profile && <ProfileForm initialData={profile} onSuccess={fetchProfile}/>}

<div className='card max-w-md p-6 flex items-center justify-between'>
  <div className='flex items-center gap-3'>
   <div className='p-2.5 bg-slate-100 rounded-lg'>
    <Lock className="w-3 h-4 text-slate-600"/>
   </div>

   <div>
    <p className='font-medium text-[15px] text-slate-900'>Password</p>
    <p className='text-xs text-slate-500'>Update Your account password</p>
   </div>
  </div>
  <button onClick={()=>setShowPasswordModal(true)} className='btn-secondary text-sm' >Change</button>
</div>

<ChangePasswordModal open={showPasswordModal} onClose={()=>setShowPasswordModal(false)}/>
</div>


   </>
  )
}

export default Settings
