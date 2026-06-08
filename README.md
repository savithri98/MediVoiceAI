# MediVoice AI
### AI-Powered Voice Medical Appointment Booking Assistant

MediVoice AI is a voice-first medical assistant that allows patients to book, cancel, and reschedule appointments entirely through voice interactions. Powered by Gemini AI and Supabase.

## Features
- **Voice-First Interaction**: Uses Browser SpeechRecognition and SpeechSynthesis for a hands-free experience.
- **AI Intent Extraction**: Gemini AI parses natural language to identify medical specialties, doctors, and appointment details.
- **Full Appointment Lifecycle**: Booking, status checks, rescheduling, and cancellations.
- **Admin Dashboard**: Comprehensive management interface for doctors, schedules, and patient records.
- **Analytics**: Real-time insights into hospital operations.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Framer Motion, Axios.
- **Backend**: Node.js, Express.js.
- **Database**: Supabase PostgreSQL.
- **AI**: Gemini 1.5 Flash.
- **Voice**: Web Speech API.

## Setup Instructions
1. **Clone the repository**.
2. **Backend Setup**:
   - `cd backend`
   - `npm install`
   - Create `.env` with `SUPABASE_URL`, `SUPABASE_KEY`, and `GEMINI_API_KEY`.
   - Run `node seed.js` to populate the database.
   - Start: `npm run start` or `nodemon index.js`.
3. **Frontend Setup**:
   - `cd frontend`
   - `npm install`
   - Start: `npm run dev`.

## API Documentation
Located in `docs/API_DOCUMENTATION.md`.
