import { ShieldCheck, EyeClosed, EyeIcon, EyeOff, EyeOffIcon, MessageCircle, UsersIcon, Loader2Icon } from 'lucide-react';
import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const LoginForm = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const {login} = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true)
        try {
            await login (email, password)
            navigate("/dashboard")
        } catch (error) {   
            toast.error(error.response?.data.error || error.message || "Login failed    ")
        }
    }   
    return (
        <>
            <div className='flex justify-center items-center m-auto flex-col'>

                <form onSubmit={handleSubmit}>
                    <div className="p-10">
                        <div className="flex justify-center">
                            <div className="w-12 h-12 flex items-center justify-center bg-indigo-950 rounded-full">
                                <UsersIcon size={20} className="text-indigo-100" />
                            </div>
                        </div>

                        <h1 className="font-bold text-2xl text-center">Welcome Back!</h1>
                        <p className="text-slate-500 text-center">
                            Please sign in to your account to continue
                        </p>
                    </div>

                    <div>
                        <label className='inline-block text-sm font-medium text-slate-700 mb-2'>Email Address</label>
                        <input className="inline-block mb-1" type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='john@example.com' />
                    </div>

                    <div className=''>
                        <label className='inline-block text-sm font-medium text-slate-700 mb-2 items-center justify-center'>Password</label>

                        <div className='relative flex items-center'>
                            <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder='••••••••' />

                            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}</button>
                        </div>
<br />
                    </div>

                    <button disabled={loading}  type="submit"  className="bg-indigo-950 px-41 py-2 text-white">{loading ? (
        <span className="inline-flex items-center gap-1">
            Please wait
            <span className="animate-bounce">•</span>
            <span className="animate-bounce [animation-delay:150ms]">•</span>
            <span className="animate-bounce [animation-delay:300ms]">•</span>
        </span>
    ) : (
        'Sign in'
    )} </button>

                </form>

                <div className="mt-6 p-4 bg-indigo-50 border border-indigo-200 rounded-xl">
    <div className="flex items-center gap-2 mb-3">
        <ShieldCheck size={16} className="text-indigo-700" />
        <h3 className="font-semibold text-indigo-950 text-sm">
            Demo Login Credentials
        </h3>
    </div>

    <div className="text-[13px] text-slate-700 space-y-2 border-indigo-900">
        <p>
            <span className="font-medium">Email:</span>{" "}
            admin123@gmail.com
        </p>

        <p>
            <span className="font-medium">Password:</span>{" "}
            admin123
        </p>
    </div>
</div>
            </div>


        </>
    )
}

export default LoginForm
