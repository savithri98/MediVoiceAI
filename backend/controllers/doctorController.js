const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

const getDoctors = async (req, res) => {
    try {
        const { data, error } = await supabase.from('doctors').select('*');
        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getSpecialties = async (req, res) => {
    try {
        const { data, error } = await supabase.from('doctors').select('specialty');
        if (error) throw error;
        const specialties = [...new Set(data.map(d => d.specialty))];
        res.json(specialties);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getAvailability = async (req, res) => {
    const { doctorId, date } = req.query;
    try {
        let query = supabase.from('time_slots').select('*').eq('is_booked', false);
        if (doctorId) query = query.eq('doctor_id', doctorId);
        if (date) query = query.eq('date', date);

        const { data, error } = await query;
        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const addDoctor = async (req, res) => {
    try {
        const { name, specialty, experience, qualification, availability_status } = req.body;
        const { data, error } = await supabase.from('doctors').insert([{ name, specialty, experience, qualification, availability_status }]).select();
        if (error) throw error;
        res.json(data[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateDoctor = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, specialty, experience, qualification, availability_status } = req.body;
        const { data, error } = await supabase.from('doctors').update({ name, specialty, experience, qualification, availability_status }).eq('id', id).select();
        if (error) throw error;
        res.json(data[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteDoctor = async (req, res) => {
    try {
        const { id } = req.params;
        const { error } = await supabase.from('doctors').delete().eq('id', id);
        if (error) throw error;
        res.json({ message: 'Doctor deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getDoctors, getSpecialties, getAvailability, addDoctor, updateDoctor, deleteDoctor };
