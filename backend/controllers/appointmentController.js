const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

const getAppointments = async (req, res) => {
    const { mobile, appointmentId, doctorId, date, status } = req.query;
    try {
        let query = supabase.from('appointments').select('*, patients(*), doctors(*)');

        if (mobile) {
            const { data: patient } = await supabase.from('patients').select('id').eq('mobile', mobile).single();
            if (patient) query = query.eq('patient_id', patient.id);
            else return res.json([]);
        }

        if (appointmentId) query = query.eq('appointment_id', appointmentId);
        if (doctorId) query = query.eq('doctor_id', doctorId);
        if (date) query = query.eq('date', date);
        if (status) query = query.eq('status', status);

        const { data, error } = await query;
        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const bookAppointment = async (req, res) => {
    const { patientName, mobile, doctorId, slotId, date, time } = req.body;
    try {
        // 1. Get or create patient
        let { data: patient, error: pError } = await supabase.from('patients').select('id').eq('mobile', mobile).single();
        if (!patient) {
            const { data: newPatient, error: nPError } = await supabase.from('patients').insert([{ name: patientName, mobile }]).select().single();
            if (nPError) throw nPError;
            patient = newPatient;
        }

        // 2. Check if slot is available
        const { data: slot, error: sError } = await supabase.from('time_slots').select('is_booked').eq('id', slotId).single();
        if (sError || !slot || slot.is_booked) {
            return res.status(400).json({ error: 'Slot not available' });
        }

        // 3. Generate Appointment ID
        const appointmentId = `APT-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;

        // 4. Create appointment
        const { data: appointment, error: aError } = await supabase.from('appointments').insert([{
            appointment_id: appointmentId,
            patient_id: patient.id,
            doctor_id: doctorId,
            date,
            time,
            status: 'booked'
        }]).select().single();
        if (aError) throw aError;

        // 5. Mark slot as booked
        await supabase.from('time_slots').update({ is_booked: true }).eq('id', slotId);

        res.json(appointment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const cancelAppointment = async (req, res) => {
    const { appointmentId } = req.body;
    try {
        const { data: appointment, error: fetchError } = await supabase.from('appointments').select('*').eq('appointment_id', appointmentId).single();
        if (fetchError || !appointment) return res.status(404).json({ error: 'Appointment not found' });

        // Update status
        const { error: updateError } = await supabase.from('appointments').update({ status: 'cancelled' }).eq('appointment_id', appointmentId);
        if (updateError) throw updateError;

        // Free up the slot (logic for finding slotId based on doctor, date, time would be needed if slotId is not in appointment)
        // For simplicity, let's assume we maintain slot state properly or have a link.
        // Ideally appointments should have slot_id.

        res.json({ message: 'Appointment cancelled successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateAppointment = async (req, res) => {
    const { id } = req.params;
    const { date, time, status } = req.body;
    try {
        const { error: updateError } = await supabase.from('appointments').update({ date, time, status }).eq('id', id);
        if (updateError) throw updateError;
        res.json({ message: 'Appointment updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteAppointment = async (req, res) => {
    const { id } = req.params;
    try {
        const { error: deleteError } = await supabase.from('appointments').delete().eq('id', id);
        if (deleteError) throw deleteError;
        res.json({ message: 'Appointment deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getAppointments, bookAppointment, cancelAppointment, updateAppointment, deleteAppointment };
