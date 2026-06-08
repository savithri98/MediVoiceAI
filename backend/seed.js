const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const doctors = [
    { name: 'Dr. Sharma', specialty: 'Dermatology', experience: '12 years', qualification: 'MBBS, MD' },
    { name: 'Dr. Rao', specialty: 'Cardiology', experience: '15 years', qualification: 'MBBS, DM' },
    { name: 'Dr. Mehta', specialty: 'Orthopedics', experience: '10 years', qualification: 'MBBS, MS' },
    { name: 'Dr. Khan', specialty: 'General Physician', experience: '18 years', qualification: 'MBBS' },
    { name: 'Dr. Gupta', specialty: 'Neurology', experience: '20 years', qualification: 'MBBS, DM' },
    { name: 'Dr. Nair', specialty: 'Pediatrics', experience: '8 years', qualification: 'MBBS, DCH' },
    { name: 'Dr. Singh', specialty: 'ENT', experience: '14 years', qualification: 'MBBS, MS' },
    { name: 'Dr. Iyer', specialty: 'Dentistry', experience: '9 years', qualification: 'BDS, MDS' },
];

async function seed() {
    console.log('Cleaning existing data...');
    await supabase.from('appointments').delete().neq('id', 0); // Clear all appointments
    await supabase.from('time_slots').delete().neq('id', 0); // Clear all slots
    await supabase.from('doctors').delete().neq('id', 0); // Clear all doctors

    console.log('Seeding doctors...');
    const { data: insertedDoctors, error: docError } = await supabase
        .from('doctors')
        .insert(doctors)
        .select();

    if (docError) {
        console.error('Error seeding doctors:', docError);
        return;
    }

    console.log('Seeding time slots...');
    const slots = [];
    const today = new Date();

    for (const doctor of insertedDoctors) {
        // Seed slots for the next 7 days
        for (let i = 0; i <= 7; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            const dateString = date.toISOString().split('T')[0];

            const times = ['10:00:00', '11:00:00', '12:00:00', '14:00:00', '15:00:00', '16:00:00'];
            for (const time of times) {
                slots.push({
                    doctor_id: doctor.id,
                    date: dateString,
                    start_time: time,
                    end_time: time.replace(/(\d+):/, (match, p1) => (parseInt(p1) + 1) + ':'),
                    is_booked: false
                });
            }
        }
    }

    const { error: slotError } = await supabase.from('time_slots').insert(slots);
    if (slotError) {
        console.error('Error seeding time slots:', slotError);
    } else {
        console.log('Seeding completed successfully!');
    }
}

seed();
