import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Users, Calendar } from 'lucide-react';
import { getAppointments, getDoctors } from '../services/api';

const Analytics = () => {
    const [analyticsData, setAnalyticsData] = useState({
        totalDoctors: 0,
        totalAppointments: 0,
        cancelledRate: '0%',
        satisfaction: '4.8/5'
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const [doctors, appointments] = await Promise.all([
                    getDoctors(),
                    getAppointments()
                ]);

                const totalDoctors = doctors.length;
                const totalAppointments = appointments.length;

                const cancelledAppts = appointments.filter(a => a.status === 'cancelled').length;
                const cancelledRate = totalAppointments > 0
                    ? Math.round((cancelledAppts / totalAppointments) * 100) + '%'
                    : '0%';

                setAnalyticsData({
                    totalDoctors,
                    totalAppointments,
                    cancelledRate,
                    satisfaction: '4.8/5' // Placeholder as there is no review system
                });
            } catch (error) {
                console.error("Failed to fetch analytics", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAnalytics();
    }, []);

    const stats = [
        { label: 'Total Doctors', value: loading ? '...' : analyticsData.totalDoctors.toString(), icon: <Users className="text-primary" />, trend: 'Live Data' },
        { label: 'Total Appointments', value: loading ? '...' : analyticsData.totalAppointments.toString(), icon: <Calendar className="text-secondary" />, trend: 'Live Data' },
        { label: 'Cancelled Rate', value: loading ? '...' : analyticsData.cancelledRate, icon: <BarChart3 className="text-red-500" />, trend: 'Live Data' },
        { label: 'Patient Satisfaction', value: analyticsData.satisfaction, icon: <TrendingUp className="text-green-500" />, trend: 'Stable' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Analytics & Insights</h2>
                <p className="text-slate-500 text-sm">Key performance indicators for MediVoice AI operations.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center">
                                {stat.icon}
                            </div>
                            <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded">{stat.trend}</span>
                        </div>
                        <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                        <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="bg-slate-50 border border-slate-100 p-8 rounded-xl flex flex-col items-center justify-center text-center min-h-[300px]">
                <BarChart3 size={48} className="text-slate-200 mb-4" />
                <h4 className="font-bold text-slate-400">Chart Visualization Placeholder</h4>
                <p className="text-slate-400 text-sm max-w-xs">Integrate Recharts or Chart.js for real-time data visualization here.</p>
            </div>
        </div>
    );
};

export default Analytics;
