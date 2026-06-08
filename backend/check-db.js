const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

async function checkSchema() {
    console.log("Checking Supabase connection and tables...");

    const tables = ['doctors', 'time_slots', 'patients', 'appointments', 'voice_sessions'];

    for (const table of tables) {
        const { data, error } = await supabase.from(table).select('*').limit(1);
        if (error) {
            console.error(`- [MISSING OR ERROR] Table: ${table}. Error: ${error.message}`);
        } else {
            console.log(`- [OK] Table: ${table} exists.`);
        }
    }
}

checkSchema();
