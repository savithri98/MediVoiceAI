import React, { useState, useEffect } from 'react';
import { getDoctors, addDoctor, updateDoctor, deleteDoctor } from '../services/api';
import { Plus, Edit2, Trash2, UserRound, X, Save } from 'lucide-react';

const DoctorManagement = () => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDoctor, setEditingDoctor] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        specialty: '',
        experience: '',
        qualification: '',
        availability_status: 'available'
    });

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const data = await getDoctors();
            setDoctors(data);
        } catch (error) {
            console.error('Error fetching doctors:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (doctor = null) => {
        if (doctor) {
            setEditingDoctor(doctor);
            setFormData({
                name: doctor.name,
                specialty: doctor.specialty,
                experience: doctor.experience,
                qualification: doctor.qualification,
                availability_status: doctor.availability_status
            });
        } else {
            setEditingDoctor(null);
            setFormData({
                name: '',
                specialty: '',
                experience: '',
                qualification: '',
                availability_status: 'available'
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingDoctor) {
                await updateDoctor(editingDoctor.id, formData);
            } else {
                await addDoctor(formData);
            }
            setIsModalOpen(false);
            fetchDoctors();
        } catch (error) {
            console.error('Error saving doctor:', error);
            alert('Failed to save doctor details.');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this doctor?')) {
            try {
                await deleteDoctor(id);
                fetchDoctors();
            } catch (error) {
                console.error('Error deleting doctor:', error);
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Doctor Management</h2>
                    <p className="text-slate-500 text-sm">Manage hospital medical staff and their information.</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
                >
                    <Plus size={18} /> Add New Doctor
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    <p>Loading doctors...</p>
                ) : (
                    doctors.map((doctor) => (
                        <div key={doctor.id} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-primary">
                                    <UserRound size={28} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">{doctor.name}</h3>
                                    <p className="text-primary text-sm font-medium">{doctor.specialty}</p>
                                </div>
                            </div>
                            <div className="text-sm text-slate-600 space-y-1">
                                <p><span className="font-semibold">Exp:</span> {doctor.experience}</p>
                                <p><span className="font-semibold">Qual:</span> {doctor.qualification}</p>
                                <div className="flex items-center gap-1 mt-2">
                                    <span className={`w-2 h-2 rounded-full ${doctor.availability_status === 'available' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                    <span className="capitalize">{doctor.availability_status}</span>
                                </div>
                            </div>
                            <div className="flex gap-2 pt-4 border-t border-slate-50 mt-auto">
                                <button
                                    onClick={() => handleOpenModal(doctor)}
                                    className="flex-1 flex items-center justify-center gap-1 text-slate-600 bg-slate-50 py-2 rounded-lg hover:bg-slate-100 transition-colors"
                                >
                                    <Edit2 size={14} /> Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(doctor.id)}
                                    className="px-3 flex items-center justify-center text-red-500 bg-red-50 py-2 rounded-lg hover:bg-red-100 transition-colors"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                            <h2 className="text-xl font-bold text-slate-800">{editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 space-y-5">
                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-slate-50 border border-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Specialty</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-slate-50 border border-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    value={formData.specialty}
                                    onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Experience</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. 10 Years"
                                        className="w-full bg-slate-50 border border-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        value={formData.experience}
                                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Qualification</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. MD, MBBS"
                                        className="w-full bg-slate-50 border border-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        value={formData.qualification}
                                        onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Status</label>
                                <select
                                    className="w-full bg-slate-50 border border-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    value={formData.availability_status}
                                    onChange={(e) => setFormData({ ...formData, availability_status: e.target.value })}
                                >
                                    <option value="available">Available</option>
                                    <option value="away">Away</option>
                                    <option value="on-leave">On Leave</option>
                                </select>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 mt-4"
                            >
                                <Save size={18} /> {editingDoctor ? 'Update Doctor' : 'Save Doctor'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DoctorManagement;
