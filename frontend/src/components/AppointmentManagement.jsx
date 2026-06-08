import React, { useState, useEffect } from 'react';
import { getAppointments } from '../services/api';
import { Search, Filter, Calendar, Clock, User, Phone } from 'lucide-react';

const AppointmentManagement = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const data = await getAppointments();
            setAppointments(data);
        } catch (error) {
            console.error('Error fetching appointments:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Appointment Management</h2>
                    <p className="text-slate-500 text-sm">Monitor and manage all patient appointments.</p>
                </div>
            </div>

            <div className="flex gap-4 items-center bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by ID, Patient, or Doctor..."
                        className="w-full bg-white border border-slate-200 pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                </div>
                <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-all font-medium">
                    <Filter size={18} /> Filters
                </button>
            </div>

            <div className="overflow-x-auto bg-white border border-slate-100 rounded-xl">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">ID</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Patient</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Doctor</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Date & Time</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {loading ? (
                            <tr><td colSpan="6" className="px-6 py-8 text-center text-slate-500">Loading appointments...</td></tr>
                        ) : appointments.length === 0 ? (
                            <tr><td colSpan="6" className="px-6 py-8 text-center text-slate-500">No appointments found.</td></tr>
                        ) : (
                            appointments.map((appt) => (
                                <tr key={appt.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <span className="font-mono text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">{appt.appointment_id}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <div className="font-bold text-slate-900">{appt.patients?.name}</div>
                                            <div className="text-xs text-slate-500 flex items-center gap-1"><Phone size={10} /> {appt.patients?.mobile}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-700 font-medium">{appt.doctors?.name}</td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm">
                                            <div className="flex items-center gap-1 text-slate-700 font-medium"><Calendar size={14} /> {appt.date}</div>
                                            <div className="flex items-center gap-1 text-slate-500"><Clock size={14} /> {appt.time}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${appt.status === 'booked' ? 'bg-blue-100 text-blue-600' :
                                            appt.status === 'cancelled' ? 'bg-red-100 text-red-600' :
                                                appt.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-600'
                                            }`}>
                                            {appt.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 flex gap-2 justify-center">
                                        <button
                                            onClick={() => alert(`Editing appointment ${appt.appointment_id} is not fully implemented in the UI yet.`)}
                                            className="p-2 text-slate-400 hover:text-primary transition-colors hover:bg-primary/5 rounded-lg"
                                        ><Edit2 size={16} /></button>
                                        <button
                                            onClick={async () => {
                                                if (window.confirm(`Are you sure you want to delete appointment ${appt.appointment_id}?`)) {
                                                    try {
                                                        const { deleteAppointmentData } = await import('../services/api');
                                                        await deleteAppointmentData(appt.id);
                                                        fetchAppointments();
                                                    } catch (e) {
                                                        console.error(e);
                                                        alert("Failed to delete");
                                                    }
                                                }
                                            }}
                                            className="p-2 text-slate-400 hover:text-red-500 transition-colors hover:bg-red-50 rounded-lg"
                                        ><Trash2 size={16} /></button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const Edit2 = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>;
const Trash2 = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>;

export default AppointmentManagement;
