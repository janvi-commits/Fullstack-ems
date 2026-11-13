
import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import NotificationBell from "../components/notifications/NotificationBell";
const Layout = () => {
    return (
        <div className="flex h-screen bg-linear-to-br from-slate-50 via-white-to-indigo-50/30">

            <Sidebar />

            <main className="flex-1 overflow-y-auto">

                {/* Dashboard Header */}
                <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3 flex justify-end">
                    <NotificationBell />
                </header>

                {/* Page Content */}
                <div className="p-4 sm:p-6 lg:p-8 max-w-400 mx-auto">
                    <Outlet />
                </div>

            </main>
        </div>
    );
};

export default Layout;
