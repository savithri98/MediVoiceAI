# MediVoice AI - Voice Command Demo Flows

The assistant supports natural speech and responds using Text-to-Speech (already implemented via `SpeechRecognition` and `SpeechSynthesis` in `VoiceAssistant.jsx`). 

Here are the sample scripts you can read aloud to test the system:

## 1. BOOK APPOINTMENT FLOW

**Patient:**
"Hello, I want to book an appointment."

**Assistant:**
"Hello, I can help you book, reschedule, cancel, or check doctor availability. Which service do you need?"

**Patient:**
"I need a dermatologist."

**Assistant:**
"Dermatologist is available. Which date do you prefer?"

**Patient:**
"Tomorrow."

**Assistant:**
"Available slots are 10 AM, 12 PM, and 4 PM. Which time do you prefer?"

**Patient:**
"10 AM."

**Assistant:**
"Please tell me your name."

**Patient:**
"Abhishek Mugali."

**Assistant:**
"Please tell me your mobile number."

**Patient:**
"9876543210."

**Assistant:**
"You want to book a dermatologist appointment tomorrow at 10 AM for Abhishek Mugali. Shall I confirm?"

**Patient:**
"Yes, confirm."

**Assistant:**
"Your appointment is confirmed. Your appointment ID is APT-1001."

---

## 2. RESCHEDULE APPOINTMENT FLOW

**Patient:**
"I want to reschedule my appointment."

**Assistant:**
"Please provide your appointment ID or mobile number."

**Patient:**
"APT-1001."

**Assistant:**
"I found your appointment with Dr Sharma tomorrow at 10 AM. What new date do you prefer?"

**Patient:**
"Friday."

**Assistant:**
"Available slots on Friday are 11 AM and 3 PM. Which time do you prefer?"

**Patient:**
"11 AM."

**Assistant:**
"Do you want to reschedule your appointment to Friday at 11 AM?"

**Patient:**
"Yes."

**Assistant:**
"Your appointment has been rescheduled successfully to Friday at 11 AM."

---

## 3. CANCEL APPOINTMENT FLOW

**Patient:**
"Cancel my appointment."

**Assistant:**
"Please provide your appointment ID or mobile number."

**Patient:**
"APT-1001."

**Assistant:**
"I found your appointment with Dr Sharma on Friday at 11 AM. Do you want to cancel it?"

**Patient:**
"Yes, cancel it."

**Assistant:**
"Your appointment has been cancelled successfully."

---

## 4. CHECK AVAILABILITY FLOW

**Patient:**
"Is Dr Sharma available tomorrow?"

**Assistant:**
"Dr Sharma is available tomorrow at 10 AM, 12 PM, and 4 PM."

---

## 5. ASK DOCTORS FLOW

**Patient:**
"What doctors are available?"

**Assistant:**
"We have Dr Sharma, dermatologist; Dr Rao, cardiologist; Dr Mehta, orthopedic; and Dr Khan, general physician."

---

## 6. ASK SPECIALTIES FLOW

**Patient:**
"What specialties do you have?"

**Assistant:**
"We have dermatology, cardiology, orthopedics, neurology, pediatrics, ENT, dentistry, and general medicine."

---

## 7. MISSING INFORMATION FLOW

**Patient:**
"I want an appointment tomorrow."

**Assistant:**
"Sure. Which doctor or specialty would you prefer?"

---

## 8. SLOT NOT AVAILABLE FLOW

**Patient:**
"I want 10 AM."

**Assistant:**
"Sorry, 10 AM is already booked. Available slots are 12 PM and 4 PM."

---

## 9. EMERGENCY FLOW

**Patient:**
"I need urgent medical help."

**Assistant:**
"If this is a medical emergency, please call emergency services immediately or visit the nearest hospital."
