/**
 * Multilingual translations and keyword mappings for MediVoice AI
 * Supported languages: English (en-IN), Kannada (kn-IN), Hindi (hi-IN)
 */

const translations = {
    "en-IN": {
        greeting: "Hello, I can help you book, reschedule, cancel, or check doctor availability. Which service do you need?",
        askSpecialty: "Sure. Which doctor or specialty would you prefer?",
        askDate: "Which date do you prefer?",
        askTime: "Available slots are 10 AM, 12 PM, and 4 PM. Which time do you prefer?",
        askName: "Please tell me your name.",
        askMobile: "Please tell me your mobile number.",
        confirmBooking: (details) => `You want to book a ${details.doctor} appointment on ${details.date} at ${details.time} for ${details.name}. Shall I confirm?`,
        bookingSuccess: (id) => `Your appointment is confirmed. Your appointment ID is ${id}.`,
        bookingDeclined: "Okay, I will not confirm this appointment.",
        cancelAsk: "Please provide your appointment ID or mobile number.",
        cancelFound: (details) => `I found your appointment with ${details.doctor} on ${details.date} at ${details.time}. Do you want to cancel it?`,
        cancelSuccess: "Your appointment has been cancelled successfully.",
        cancelDeclined: "Okay, I will not cancel your appointment.",
        cancelNotFound: "I could not find any appointment with that detail. Please check and try again.",
        rescheduleAsk: "Please provide your appointment ID or mobile number.",
        rescheduleAskDate: "What new date do you prefer?",
        rescheduleAskTime: "Available slots are 10 AM, 12 PM, and 4 PM. Which time do you prefer?",
        rescheduleConfirm: (details) => `Do you want to reschedule your appointment to ${details.date} at ${details.time}?`,
        rescheduleSuccess: (details) => `Your appointment has been rescheduled successfully to ${details.date} at ${details.time}.`,
        rescheduleDeclined: "Okay, I will not reschedule your appointment.",
        emergency: "If this is a medical emergency, please call emergency services immediately or visit the nearest hospital.",
        availabilityAskDoctor: "Which doctor or specialty availability do you want to check?",
        availabilityAskDate: "Which date do you want to check?",
        availabilityResult: (details) => `${details.doctor} is available on ${details.date} at 10 AM, 12 PM, and 4 PM.`,
        discoveryResult: (details) => `${details.specialty} is available. We have ${details.doctors}. Which date do you prefer?`,
        error: "Sorry, I am facing a technical issue. Please try again.",
    },
    "kn-IN": {
        greeting: "ನಮಸ್ಕಾರ, ನಾನು ನಿಮಗೆ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಬುಕ್ ಮಾಡಲು, ಮರುನಿಗದಿ ಮಾಡಲು, ರದ್ದು ಮಾಡಲು ಅಥವಾ ವೈದ್ಯರ ಲಭ್ಯತೆ ಪರಿಶೀಲಿಸಲು ಸಹಾಯ ಮಾಡಬಹುದು. ನಿಮಗೆ ಯಾವ ಸೇವೆ ಬೇಕು?",
        askSpecialty: "ನೀವು ಯಾವ ವೈದ್ಯರು ಅಥವಾ ವಿಶೇಷತೆಯನ್ನು ಬಯಸುತ್ತೀರಿ?",
        askDate: "ನೀವು ಯಾವ ದಿನಾಂಕವನ್ನು ಬಯಸುತ್ತೀರಿ?",
        askTime: "ಲಭ್ಯವಿರುವ ಸಮಯಗಳು ಬೆಳಿಗ್ಗೆ 10 ಗಂಟೆ, ಮಧ್ಯಾಹ್ನ 12 ಗಂಟೆ ಮತ್ತು ಸಂಜೆ 4 ಗಂಟೆ. ನೀವು ಯಾವ ಸಮಯವನ್ನು ಬಯಸುತ್ತೀರಿ?",
        askName: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ಹೇಳಿ.",
        askMobile: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ಹೇಳಿ.",
        confirmBooking: (details) => `ನೀವು ${details.name} ಗಾಗಿ ${details.date} ರಂದು ${details.time} ಕ್ಕೆ ${details.doctor} ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಬುಕ್ ಮಾಡಲು ಬಯಸುತ್ತೀರಿ. ನಾನು ಇದನ್ನು ದೃಢೀಕರಿಸಬಹುದೇ?`,
        bookingSuccess: (id) => `ನಿಮ್ಮ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ದೃಢೀಕರಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಐಡಿ ${id}.`,
        bookingDeclined: "ಸರಿ, ನಾನು ಈ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ದೃಢೀಕರಿಸುವುದಿಲ್ಲ.",
        cancelAsk: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಐಡಿ ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನೀಡಿ.",
        cancelFound: (details) => `ನಿಮ್ಮ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ${details.doctor} ಜೊತೆ ${details.date} ರಂದು ${details.time} ಕ್ಕೆ ಕಂಡುಬಂದಿದೆ. ನೀವು ಇದನ್ನು ರದ್ದು ಮಾಡಲು ಬಯಸುತ್ತೀರಾ?`,
        cancelSuccess: "ನಿಮ್ಮ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಯಶಸ್ವಿಯಾಗಿ ರದ್ದುಪಡಿಸಲಾಗಿದೆ.",
        cancelDeclined: "ಸರಿ, ನಾನು ನಿಮ್ಮ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ರದ್ದು ಮಾಡುವುದಿಲ್ಲ.",
        cancelNotFound: "ಆ ವಿವರಗಳೊಂದಿಗೆ ಯಾವುದೇ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        rescheduleAsk: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಐಡಿ ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನೀಡಿ.",
        rescheduleAskDate: "ನೀವು ಯಾವ ಹೊಸ ದಿನಾಂಕವನ್ನು ಬಯಸುತ್ತೀರಿ?",
        rescheduleAskTime: "ಲಭ್ಯವಿರುವ ಸಮಯಗಳು ಬೆಳಿಗ್ಗೆ 10, ಮಧ್ಯಾಹ್ನ 12 ಮತ್ತು ಸಂಜೆ 4. ನೀವು ಯಾವ ಸಮಯವನ್ನು ಬಯಸುತ್ತೀರಿ?",
        rescheduleConfirm: (details) => `ನಿಮ್ಮ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ${details.date} ರಂದು ${details.time} ಕ್ಕೆ ಮರುನಿಗದಿ ಮಾಡಲು ಬಯಸುತ್ತೀರಾ?`,
        rescheduleSuccess: (details) => `ನಿಮ್ಮ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಯಶಸ್ವಿಯಾಗಿ ${details.date} ರಂದು ${details.time} ಕ್ಕೆ ಮರುನಿಗದಿ ಮಾಡಲಾಗಿದೆ.`,
        rescheduleDeclined: "ಸರಿ, ನಾನು ನಿಮ್ಮ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಮರುನಿಗದಿ ಮಾಡುವುದಿಲ್ಲ.",
        emergency: "ಇದು ವೈದ್ಯಕೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಾಗಿದ್ದರೆ, ದಯವಿಟ್ಟು ತಕ್ಷಣ ತುರ್ತು ಸೇವೆಗಳಿಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿ.",
        availabilityAskDoctor: "ನೀವು ಯಾವ ವೈದ್ಯರು ಅಥವಾ ವಿಶೇಷತೆಯ ಲಭ್ಯತೆ ಪರಿಶೀಲಿಸಲು ಬಯಸುತ್ತೀರಿ?",
        availabilityAskDate: "ನೀವು ಯಾವ ದಿನಾಂಕವನ್ನು ಪರಿಶೀಲಿಸಲು ಬಯಸುತ್ತೀರಿ?",
        availabilityResult: (details) => `${details.doctor} ${details.date} ರಂದು ಬೆಳಿಗ್ಗೆ 10, ಮಧ್ಯಾಹ್ನ 12 ಮತ್ತು ಸಂಜೆ 4 ಕ್ಕೆ ಲಭ್ಯವಿದ್ದಾರೆ.`,
        discoveryResult: (details) => `${details.specialty} ಲಭ್ಯವಿದೆ. ನಮ್ಮಲ್ಲಿ ${details.doctors} ಇದ್ದಾರೆ. ನೀವು ಯಾವ ದಿನಾಂಕವನ್ನು ಬಯಸುತ್ತೀರಿ?`,
        error: "ಕ್ಷಮಿಸಿ, ನಾನು ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆಯನ್ನು ಎದುರಿಸುತ್ತಿದ್ದೇನೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    },
    "hi-IN": {
        greeting: "नमस्ते, मैं आपकी अपॉइंटमेंट बुक करने, रीशेड्यूल करने, कैंसल करने या डॉक्टर की उपलब्धता जांचने में मदद कर सकता हूँ। आपको कौन सी सेवा चाहिए?",
        askSpecialty: "आप कौन से डॉक्टर या स्पेशलिटी चाहते हैं?",
        askDate: "आप कौन सी तारीख चाहते हैं?",
        askTime: "उपलब्ध समय 10 AM, 12 PM और 4 PM हैं। आप कौन सा समय चाहते हैं?",
        askName: "कृपया अपना नाम बताइए।",
        askMobile: "कृपया अपना मोबाइल नंबर बताइए।",
        confirmBooking: (details) => `आप ${details.name} के लिए ${details.date} को ${details.time} पर ${details.doctor} की अपॉइंटमेंट बुक करना चाहते हैं। क्या मैं इसे कन्फर्म कर दूँ?`,
        bookingSuccess: (id) => `आपकी अपॉइंटमेंट कन्फर्म हो गई है। आपकी अपॉइंटमेंट आईडी है ${id}.`,
        bookingDeclined: "ठीक है, मैं इस अपॉइंटमेंट को कन्फर्म नहीं करूँगा।",
        cancelAsk: "कृपया अपनी अपॉइंटमेंट आईडी या मोबाइल नंबर बताइए।",
        cancelFound: (details) => `मुझे आपकी अपॉइंटमेंट ${details.doctor} के साथ ${details.date} को ${details.time} पर मिली है। क्या आप इसे कैंसल करना चाहते हैं?`,
        cancelSuccess: "आपकी अपॉइंटमेंट सफलतापूर्वक कैंसल कर दी गई है।",
        cancelDeclined: "ठीक है, मैं आपकी अपॉइंटमेंट कैंसल नहीं करूँगा।",
        cancelNotFound: "उस विवरण से कोई अपॉइंटमेंट नहीं मिली। कृपया जांचें और पुनः प्रयास करें।",
        rescheduleAsk: "कृपया अपनी अपॉइंटमेंट आईडी या मोबाइल नंबर बताइए।",
        rescheduleAskDate: "आप कौन सी नई तारीख चाहते हैं?",
        rescheduleAskTime: "उपलब्ध समय 10 AM, 12 PM और 4 PM हैं। आप कौन सा समय चाहते हैं?",
        rescheduleConfirm: (details) => `क्या आप अपनी अपॉइंटमेंट ${details.date} को ${details.time} पर रीशेड्यूल करना चाहते हैं?`,
        rescheduleSuccess: (details) => `आपकी अपॉइंटमेंट सफलतापूर्वक ${details.date} को ${details.time} पर रीशेड्यूल कर दी गई है।`,
        rescheduleDeclined: "ठीक है, मैं आपकी अपॉइंटमेंट रीशेड्यूल नहीं करूँगा।",
        emergency: "अगर यह मेडिकल इमरजेंसी है, तो तुरंत इमरजेंसी सेवाओं को कॉल करें या नजदीकी अस्पताल जाएँ।",
        availabilityAskDoctor: "आप किस डॉक्टर या स्पेशलिटी की उपलब्धता जांचना चाहते हैं?",
        availabilityAskDate: "आप कौन सी तारीख जांचना चाहते हैं?",
        availabilityResult: (details) => `${details.doctor} ${details.date} को 10 AM, 12 PM और 4 PM पर उपलब्ध हैं।`,
        discoveryResult: (details) => `${details.specialty} उपलब्ध है। हमारे पास ${details.doctors} हैं। आप कौन सी तारीख चाहते हैं?`,
        error: "क्षमा करें, मुझे एक तकनीकी समस्या आ रही है। कृपया पुनः प्रयास करें।",
    }
};

// Multilingual keyword normalization → English
const keywordMap = {
    // Kannada → English
    "ಬುಕ್": "book", "ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಬೇಕು": "book appointment",
    "ರದ್ದು": "cancel", "ಕ್ಯಾನ್ಸಲ್": "cancel",
    "ಬದಲಿಸಿ": "reschedule", "ಮರುನಿಗದಿ": "reschedule",
    "ವೈದ್ಯರು": "doctor", "ಡಾಕ್ಟರ್": "doctor",
    "ನಾಳೆ": "tomorrow", "ಇಂದು": "today",
    "ಹೌದು": "yes", "ಇಲ್ಲ": "no",
    "ನಮಸ್ಕಾರ": "hello", "ಹಲೋ": "hello",
    "namaskara": "hello", "namaste": "hello",
    "ತುರ್ತು": "emergency",
    // Hindi → English
    "बुक": "book", "अपॉइंटमेंट चाहिए": "book appointment",
    "रद्द": "cancel", "कैंसल": "cancel",
    "बदलना": "reschedule", "रीशेड्यूल": "reschedule",
    "डॉक्टर": "doctor",
    "कल": "tomorrow", "आज": "today",
    "हाँ": "yes", "हां": "yes", "जी": "yes", "जी हाँ": "yes",
    "नहीं": "no",
    "नमस्ते": "hello",
    "इमरजेंसी": "emergency",
};

// Specialty mappings for Kannada/Hindi
const multilingualSpecialties = {
    // Kannada
    "ಚರ್ಮರೋಗ": "dermatology", "ಚರ್ಮ ವೈದ್ಯ": "dermatology",
    "ಹೃದಯ ರೋಗ": "cardiology", "ಹೃದಯ ವೈದ್ಯ": "cardiology",
    "ಮೂಳೆ": "orthopedics", "ನರ ರೋಗ": "neurology",
    "ಮಕ್ಕಳ ವೈದ್ಯ": "pediatrics", "ಹಲ್ಲು": "dentistry",
    "ಸಾಮಾನ್ಯ ವೈದ್ಯ": "general medicine",
    // Hindi
    "त्वचा": "dermatology", "त्वचा रोग": "dermatology",
    "हृदय": "cardiology", "हृदय रोग": "cardiology",
    "हड्डी": "orthopedics", "हड्डी रोग": "orthopedics",
    "बच्चों का डॉक्टर": "pediatrics", "दांत": "dentistry",
    "सामान्य चिकित्सक": "general medicine",
};

/**
 * Normalize multilingual text to English equivalent keywords
 */
const normalizeToEnglish = (text) => {
    let normalized = text;
    // Sort by length descending so longer phrases match first
    const sortedKeys = Object.keys(keywordMap).sort((a, b) => b.length - a.length);
    for (const key of sortedKeys) {
        // Use case-insensitive global replacement
        normalized = normalized.replace(new RegExp(key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), keywordMap[key]);
    }
    return normalized;
};

/**
 * Extract specialty from multilingual input
 */
const extractMultilingualSpecialty = (text) => {
    const lower = text.toLowerCase();
    const sortedKeys = Object.keys(multilingualSpecialties).sort((a, b) => b.length - a.length);
    for (const key of sortedKeys) {
        if (lower.includes(key)) {
            return multilingualSpecialties[key];
        }
    }
    return null;
};

/**
 * Get translation function for a language
 */
const getTranslations = (lang = "en-IN") => {
    return translations[lang] || translations["en-IN"];
};

module.exports = {
    translations,
    keywordMap,
    multilingualSpecialties,
    normalizeToEnglish,
    extractMultilingualSpecialty,
    getTranslations
};
