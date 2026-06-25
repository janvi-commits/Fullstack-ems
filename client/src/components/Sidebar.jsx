import { CalendarIcon, ChevronRightIcon, DollarSignIcon, FileTextIcon, LayoutGridIcon, MenuIcon, SettingsIcon, UserIcon, XIcon, LogOutIcon } from 'lucide-react'
import React, { useActionState, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { dummyProfileData } from '../assets/assets'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import api from "../api/axios.js"

const Sidebar = () => {
    const { pathname } = useLocation()
    const [userName, setUsername] = useState()
    const [mobileOpen, setMobileOpen] = useState(false)

    const {user, loading, logout} = useAuth()
    useEffect(() => {
      api.get("/profile").then(({data}) => {
        if(data.firstName) setUsername(`${data.firstName} ${data.lastName}`.trim());
      })
    }, [])

    useEffect(() => {
        setMobileOpen(false)        
    }, [pathname])

    const role = user?.role

    const navItems = [  
        { name: "Dashboard", href: '/dashboard', icon: LayoutGridIcon },
        role === 'ADMIN' ?
            { name: "Employees", href: '/employees', icon: UserIcon } :
            { name: "Attendance", href: '/attendance', icon: CalendarIcon },
        { name: "Leave", href: '/leave', icon: FileTextIcon },
        { name: "Payslips", href: '/payslips', icon: DollarSignIcon },
        { name: "Settings", href: '/settings', icon: SettingsIcon },
    ]
    

    const handleLogout = async() => {
        await logout();
        window.location = '/login'
    }
    const sidebarContent = (            

        <>
            {/* header */}
            <div className="px-0 pt-6 pb-5 border-b border-white/6 ">
                <div className='flex items-center ml-5'>
                    <div className='flex justify-center flex-start gap-3 p-1'>
                        <UserIcon className=" text-white size-8 p-1" />
                        <div>
                            <p className='font-semibold text-[15px] text-white tracking-wide'>Employee MS</p>
                            <p className='text-[13px] text-slate-500 font-medium'>
                                Management System
                            </p>
                        </div>

                    </div>
                    <button onClick={() => setMobileOpen(false)} className='lg:hidden text-slate-400 right-1 hover:text-white p-1'><XIcon size={20} /></button>
                    <div>
                    </div>
                </div>
            </div>

            {/* profile card */}

            {userName && (
                <div className="mx-3 mt-4 mb-1 p-2 rounded-lg bg-white/3 border border-white/4">
                    <div className='flex items-center gap-3'>
                        <div className='w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center ring-1 ring-white/10 shrink-0'>
                            <span className='text-slate-400 test-xs font-semibold'>
                                {userName.charAt(0).toUpperCase()}
                            </span>
                        </div>
                        <div className='min-w-0'>
                            <p className="text-[13px] font-medium text-slate-200 truncate">{userName}</p>
                            <p className='text-[11px] text-slate-500 truncate'>{role === "ADMIN" ? "Administrator" : 'Employee'}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* section label */}

            <div className='px-5 pt-5 pb-2'>
                <p className='text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500'>Navigation</p>
            </div>

            {/* navigation list */}
            <div className="flex-1 px-3 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.href}
                            to={item.href}
                            className={`relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
        ${isActive
                                    ? "bg-indigo-500/10 text-indigo-300"
                                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                                }`}
                        >
                            {/* Left active indicator */}
                            {isActive && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-indigo-500" />
                            )}

                            {/* Icon */}
                            <item.icon className="w-3.5 h-3.5 shrink-0" />

                            {/* Text */}
                            <span className="flex-1 text-sm">{item.name}</span>

                            {/* Right arrow */}
                            {isActive && (
                                <ChevronRightIcon className="w-4 h-4 text-indigo-400" />
                            )}
                        </Link>
                    );
                })}
            </div>

            <div className='p-3 border-t border-white/6'>
                <button onClick={handleLogout} className='flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-[13px] font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-500/8'>
                    <LogOutIcon className='w-[17px] h-[17px]' />
                    <span>Logout</span></button>
            </div>
        </>
    )
    return (
        <>
            {/* mobile hamburger icon */}
            <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden fixed top-1 left-1 z-[80] p-1.5 bg-slate-900 text-white rounded-lg"
            >
                <MenuIcon size={14} />
            </button>
            {/* Mobile overlay */}
            {mobileOpen && (
                <div
                    onClick={() => setMobileOpen(false)}
                    className="lg:hidden fixed inset-0 bg-black/50 z-40"
                />
            )}

            {/* sidebar - desktop */}
            <aside className='hidden lg:flex flex-col h-full w-[260px] bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white shrink-0 border-r border-white/10'>
                {sidebarContent}
            </aside>

            {/* sidebar - mobile */}
            <aside
                className={`lg:hidden fixed inset-y-0 left-0 w-72 flex flex-col h-full bg-slate-900 text-white z-[70] transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {sidebarContent}
            </aside>
        </>
    )
}

export default Sidebar


// B+_6WSckp7V$Kpx