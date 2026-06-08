const express = require('express');
const router = express.Router();
const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// GET /api/patients - Fetch all patients with their total appointments
router.get('/', async (req, res) => {
    try {
        // Fetch all patients
        const { data: patients, error: patientsError } = await supabase
            .from('patients')
            .select('*')
            .order('created_at', { ascending: false });

        if (patientsError) {
            console.error('Database Error:', patientsError);
            return res.status(500).json({ error: patientsError.message });
        }

        // Fetch all appointments to aggregate by patient_id
        const { data: appointments, error: apptError } = await supabase
            .from('appointments')
            .select('patient_id');

        if (apptError) {
            console.error('Database Error:', apptError);
            return res.status(500).json({ error: apptError.message });
        }

        // Calculate counts
        const apptCounts = {};
        appointments.forEach(appt => {
            if (appt.patient_id) {
                apptCounts[appt.patient_id] = (apptCounts[appt.patient_id] || 0) + 1;
            }
        });

        // Map counts to patients
        const enrichedPatients = patients.map(p => ({
            ...p,
            totalAppointments: apptCounts[p.id] || 0
        }));

        res.json(enrichedPatients);
    } catch (error) {
        console.error('Server error fetching patients:', error);
        res.status(500).json({ error: 'Failed to fetch patients' });
    }
});

module.exports = router;
