import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const processVoice = async (text, sessionId, lang = 'en-IN') => {
    const response = await api.post('/voice/process', { text, sessionId, lang });
    return response.data;
};

export const getDoctors = async () => {
    const response = await api.get('/doctors');
    return response.data;
};

export const getPatients = async () => {
    const response = await api.get('/patients');
    return response.data;
};

export const getSpecialties = async () => {
    const response = await api.get('/specialties');
    return response.data;
};

export const addDoctor = async (doctorData) => {
    const response = await api.post('/doctors', doctorData);
    return response.data;
};

export const updateDoctor = async (id, doctorData) => {
    const response = await api.put(`/doctors/${id}`, doctorData);
    return response.data;
};

export const deleteDoctor = async (id) => {
    const response = await api.delete(`/doctors/${id}`);
    return response.data;
};

export const getAppointments = async (filters = {}) => {
    const response = await api.get('/appointments', { params: filters });
    return response.data;
};

export const updateAppointmentData = async (id, apptData) => {
    const response = await api.put(`/appointments/${id}`, apptData);
    return response.data;
};

export const deleteAppointmentData = async (id) => {
    const response = await api.delete(`/appointments/${id}`);
    return response.data;
};

export default api;
