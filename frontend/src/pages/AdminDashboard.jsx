import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, CalendarDays, UserRound, BarChart3, Settings } from 'lucide-react';

import DoctorManagement from '../components/DoctorManagement';
import AppointmentManagement from '../components/AppointmentManagement';
import PatientManagement from '../components/PatientManagement';
import Analytics from '../components/Analytics';

const AdminDashboard = () => {
    const location = useLocation();

    const menuItems = [
        { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
        { name: 'Doctors', path: '/admin/doctors', icon: <UserRound size={20} /> },
        { name: 'Appointments', path: '/admin/appointments', icon: <CalendarDays size={20} /> },
        { name: 'Patients', path: '/admin/patients', icon: <Users size={20} /> },
        { name: 'Analytics', path: '/admin/analytics', icon: <BarChart3 size={20} /> },
        { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
    ];

    return (
        <div className="flex gap-8">
            {/* Sidebar */}
            <aside className="w-64 bg-white/50 backdrop-blur-sm rounded-2xl border border-slate-100 p-8 shadow-sm h-fit sticky top-28">
                <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8 px-4">Management</h2>
                <nav className="space-y-3">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-4 px-4 py-3.5 rounded-xl font-bold text-sm transition-all ${location.pathname === item.path
                                ? 'bg-primary text-white shadow-xl shadow-primary/20'
                                : 'text-slate-500 hover:bg-white hover:text-primary'
                                }`}
                        >
                            {item.icon}
                            {item.name}
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 space-y-8">
                <div className="bg-white p-10 rounded-2xl border border-slate-100 shadow-sm min-h-[700px]">
                    <Routes>
                        <Route path="/" element={<Analytics />} />
                        <Route path="/doctors" element={<DoctorManagement />} />
                        <Route path="/appointments" element={<AppointmentManagement />} />
                        <Route path="/patients" element={<PatientManagement />} />
                        <Route path="/analytics" element={<Analytics />} />
                        <Route path="/settings" element={<h1 className="text-2xl font-bold">System Settings</h1>} />
                    </Routes>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
