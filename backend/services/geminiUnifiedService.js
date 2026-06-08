const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();
const { normalizeToEnglish, extractMultilingualSpecialty, getTranslations } = require("./translations");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

const ruleBasedExtraction = (text = "") => {
    // Normalize multilingual input to English before extraction
    const normalized = normalizeToEnglish(text);
    const lower = normalized.toLowerCase();

    const mobile = text.match(/\b[0-9]{10}\b/)?.[0] || null;
    const appointmentId = text.match(/\bAPT-[A-Z0-9-]+\b/i)?.[0]?.toUpperCase() || null;
    const date = lower.match(/\b(today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i)?.[0] || text.match(/\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b/)?.[0] || null;
    let timeMatch = text.match(/\b(10|12|4)\s*([aApP]\.?\s*[mM]\.?|o'?clock)?\b/i)?.[0] || null;
    let time = null;
    if (timeMatch) {
        if (timeMatch.includes('10')) time = '10 AM';
        else if (timeMatch.includes('12')) time = '12 PM';
        else if (timeMatch.includes('4')) time = '4 PM';
    }

    const specialties = [
        "dermatologist", "dermatology", "cardiologist", "cardiology",
        "orthopedic", "orthopedics", "neurologist", "neurology",
        "pediatrician", "pediatrics", "dentist", "dentistry",
        "ent", "general physician", "general medicine"
    ];
    let specialty = specialties.find((s) => lower.includes(s)) || null;
    // Also check multilingual specialty keywords
    if (!specialty) specialty = extractMultilingualSpecialty(text);

    const doctorName = text.match(/\b(dr\.?|doctor)\s+[a-z]+/i)?.[0] || null;

    let confirmation = null;
    if (/\b(yes|yeah|yep|sure|confirm|ok|okay)\b/i.test(normalized)) confirmation = true;
    if (/\b(no|nope|stop|cancel|do not|don't)\b/i.test(normalized)) confirmation = false;

    let patientName = null;
    const nameMatch = text.match(/\b(?:my name is|i am|i'm|this is)\s+([a-zA-Z ]{2,40})\b/i);
    if (nameMatch) {
        patientName = nameMatch[1].replace(/\b(my|number|mobile|phone|appointment|doctor|dr)\b/gi, "").trim();
    }

    // Detect intents from normalized text
    let detectedIntent = null;
    if (/\b(emergency|urgent)\b/i.test(normalized)) detectedIntent = "emergency";
    else if (/\b(cancel)\b/i.test(normalized)) detectedIntent = "cancel";
    else if (/\b(reschedule|move)\b/i.test(normalized)) detectedIntent = "reschedule";
    else if (/\b(available|availability|free)\b/i.test(normalized)) detectedIntent = "availability";
    else if (/\b(book|appointment)\b/i.test(normalized)) detectedIntent = "book";
    else if (/\b(hello|hi|hey)\b/i.test(normalized)) detectedIntent = "greeting";

    return { mobile, appointmentId, date, time, specialty, doctorName, confirmation, patientName, detectedIntent };
};

const getLastBotMessage = (history = []) => {
    return [...history].reverse().find((msg) => msg.role === "bot" || msg.role === "assistant")?.content?.toLowerCase() || "";
};

const generateAppointmentId = () => {
    const random = Math.floor(1000 + Math.random() * 9000);
    return `APT-${Date.now().toString().slice(-6)}-${random}`;
};

const normalizeSpecialty = (value) => {
    if (!value) return null;
    const map = {
        dermatologist: "dermatology", cardiologist: "cardiology",
        orthopedic: "orthopedics", neurologist: "neurology",
        pediatrician: "pediatrics", dentist: "dentistry",
        "general physician": "general medicine"
    };
    return map[value.toLowerCase()] || value.toLowerCase();
};

const processAILogic = async (text, history = [], bookingState = {}, lang = "en-IN") => {
    const rules = ruleBasedExtraction(text);
    const lower = text.toLowerCase();
    const lastBot = getLastBotMessage(history);
    const t = getTranslations(lang);

    const activeFlows = ["book", "cancel", "reschedule"];
    const previousIntent = activeFlows.includes(bookingState.currentIntent) ? bookingState.currentIntent : null;

    const state = {
        currentIntent: previousIntent,
        awaitingAppointmentLookup: bookingState.awaitingAppointmentLookup ?? false,
        awaitingCancelConfirmation: bookingState.awaitingCancelConfirmation ?? false,
        selectedAppointment: bookingState.selectedAppointment || null,
        specialty: bookingState.specialty || rules.specialty || null,
        doctorName: bookingState.doctorName || rules.doctorName || null,
        date: bookingState.date || rules.date || null,
        time: bookingState.time || rules.time || null,
        patientName: bookingState.patientName || rules.patientName || null,
        mobileNumber: bookingState.mobileNumber || rules.mobile || null,
        awaitingConfirmation: bookingState.awaitingConfirmation || false,
        appointmentId: bookingState.appointmentId || rules.appointmentId || null,
    };

    state.specialty = normalizeSpecialty(state.specialty);

    // Context-sensitive plain input capture
    if ((lastBot.includes("tell me your name") || lastBot.includes("ಹೆಸರನ್ನು") || lastBot.includes("नाम बताइए")) && !state.patientName && rules.confirmation === null) {
        let cleanName = text.replace(/[^a-zA-Z0-9 \u0C80-\u0CFF\u0900-\u097F]/g, "").replace(/\b(my name is|i am|im|i'm|this is)\b/gi, "").trim();
        if (!cleanName && lower.length > 1 && lower.length < 30) cleanName = text.trim();
        if (cleanName.length >= 2) state.patientName = cleanName;
    }

    if ((lastBot.includes("mobile number") || lastBot.includes("ಮೊಬೈಲ್") || lastBot.includes("मोबाइल")) && !state.mobileNumber) {
        const cleanNum = text.replace(/[^0-9]/g, "");
        if (cleanNum.length >= 10) state.mobileNumber = cleanNum.slice(-10);
    }

    // Intent detection (only set if not locked)
    if (!state.currentIntent) {
        if (rules.detectedIntent === "emergency") state.currentIntent = "emergency";
        else if (rules.detectedIntent === "cancel") state.currentIntent = "cancel";
        else if (rules.detectedIntent === "reschedule") state.currentIntent = "reschedule";
        else if (rules.detectedIntent === "availability") state.currentIntent = "availability";
        else if (rules.detectedIntent === "book" || state.specialty || state.doctorName || state.patientName || state.mobileNumber) state.currentIntent = "book";
        else if (rules.detectedIntent === "greeting") state.currentIntent = "greeting";
        else state.currentIntent = "query";
    }

    let responseText = "";
    const intent = state.currentIntent;

    if (intent === "emergency") {
        responseText = t.emergency;
        state.currentIntent = null;
    } else if (intent === "greeting") {
        responseText = t.greeting;
        state.currentIntent = null; // Reset so next message can set a new intent
    } else if (intent === "availability") {
        if (!state.specialty && !state.doctorName) {
            responseText = t.availabilityAskDoctor;
        } else if (!state.date) {
            responseText = t.availabilityAskDate;
        } else {
            responseText = t.availabilityResult({ doctor: state.doctorName || state.specialty, date: state.date });
            state.currentIntent = null; // flow done
        }
    } else if (intent === "cancel") {
        if (!state.appointmentId && !state.mobileNumber) {
            state.awaitingAppointmentLookup = true;
            responseText = t.cancelAsk;
        } else if (state.awaitingAppointmentLookup) {
            responseText = ""; // Handled by VoiceController DB lookup
        } else if (state.awaitingCancelConfirmation) {
            if (rules.confirmation === true) {
                responseText = ""; // Handled by VoiceController DB commit
            } else if (rules.confirmation === false) {
                responseText = t.cancelDeclined;
            } else {
                responseText = t.cancelFound({
                    doctor: state.selectedAppointment?.doctorName || 'the doctor',
                    date: state.selectedAppointment?.date || '',
                    time: state.selectedAppointment?.time || ''
                });
            }
        }
    } else if (intent === "reschedule") {
        if (!state.appointmentId && !state.mobileNumber) {
            responseText = t.rescheduleAsk;
        } else if (!state.date) {
            responseText = t.rescheduleAskDate;
        } else if (!state.time) {
            responseText = t.rescheduleAskTime;
        } else if (rules.confirmation === true) {
            responseText = t.rescheduleSuccess({ date: state.date, time: state.time });
        } else if (rules.confirmation === false) {
            responseText = t.rescheduleDeclined;
        } else {
            responseText = t.rescheduleConfirm({ date: state.date, time: state.time });
        }
    } else if (intent === "book") {
        if (!state.specialty && !state.doctorName) {
            responseText = t.askSpecialty;
        } else if (!state.date) {
            responseText = t.askDate;
        } else if (!state.time) {
            responseText = t.askTime;
        } else if (!state.patientName) {
            responseText = t.askName;
        } else if (!state.mobileNumber) {
            responseText = t.askMobile;
        } else if (rules.confirmation === true) {
            const appointmentId = generateAppointmentId();
            state.appointmentId = appointmentId;
            responseText = t.bookingSuccess(appointmentId);
        } else if (rules.confirmation === false) {
            responseText = t.bookingDeclined;
        } else {
            responseText = t.confirmBooking({
                doctor: state.doctorName || state.specialty,
                date: state.date,
                time: state.time,
                name: state.patientName
            });
        }
    } else {
        // Fallback: try Gemini for unknown queries
        const langLabel = lang === "kn-IN" ? "Kannada" : lang === "hi-IN" ? "Hindi" : "English";
        try {
            const prompt = `You are MediVoice AI, a hospital voice appointment assistant. Reply in ${langLabel}.\nUser said: "${text}"\nReply in one short sentence. You can help with: booking, rescheduling, cancelling, checking availability.`;
            const result = await model.generateContent(prompt);
            responseText = result.response.text().trim();
        } catch (error) {
            console.error("Gemini API Error:", error.message);
            responseText = t.error;
        }
    }

    return {
        intent: intent,
        ...state,
        confirmation: rules.confirmation,
        responseText,
        newBookingState: state
    };
};

module.exports = {
    processAILogic,
    ruleBasedExtraction
};