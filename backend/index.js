const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { createClient } = require('@supabase/supabase-js');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const doctorRoutes = require('./routes/doctorRoutes');
const { appointmentRouter, voiceRouter } = require('./routes/appointmentRoutes');
const patientsRouter = require('./routes/patients');

app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRouter);
app.use('/api/voice', voiceRouter);
app.use('/api/patients', patientsRouter);

app.get('/', (req, res) => {
    res.send('MediVoice AI Backend is running');
});

// Basic Route for testing
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

// Keep process alive and handle errors
setInterval(() => { }, 1000);

process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

module.exports = { app, supabase };
