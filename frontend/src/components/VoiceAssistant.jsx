import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Loader2, Volume2, User, Bot, Sparkles, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { processVoice } from '../services/api';

const LANGUAGES = [
    { code: 'en-IN', label: 'English', flag: '🇬🇧' },
    { code: 'kn-IN', label: 'ಕನ್ನಡ', flag: '🇮🇳' },
    { code: 'hi-IN', label: 'हिन्दी', flag: '🇮🇳' },
];

const GREETINGS = {
    'en-IN': 'Hello! I am your MediVoice AI assistant. How can I help you today? You can ask me to book appointments, check availability, or manage your schedule.',
    'kn-IN': 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ MediVoice AI ಸಹಾಯಕ. ನಾನು ನಿಮಗೆ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಬುಕ್ ಮಾಡಲು, ಲಭ್ಯತೆ ಪರಿಶೀಲಿಸಲು ಅಥವಾ ನಿಮ್ಮ ವೇಳಾಪಟ್ಟಿ ನಿರ್ವಹಿಸಲು ಸಹಾಯ ಮಾಡಬಹುದು.',
    'hi-IN': 'नमस्ते! मैं आपका MediVoice AI सहायक हूँ। मैं आपकी अपॉइंटमेंट बुक करने, उपलब्धता जांचने या शेड्यूल प्रबंधित करने में मदद कर सकता हूँ।',
};

const VoiceAssistant = () => {
    const [isListening, setIsListening] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [inputText, setInputText] = useState('');
    const [selectedLang, setSelectedLang] = useState(() => localStorage.getItem('medivoice-lang') || 'en-IN');
    const [showLangMenu, setShowLangMenu] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'bot', text: GREETINGS[localStorage.getItem('medivoice-lang') || 'en-IN'] }
    ]);
    const [sessionId, setSessionId] = useState(() => Math.random().toString(36).substring(7));
    const messagesEndRef = useRef(null);

    const recognitionRef = useRef(null);
    const synthesisRef = useRef(window.speechSynthesis);
    const silenceTimerRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Reinitialize speech recognition when language changes
    useEffect(() => {
        localStorage.setItem('medivoice-lang', selectedLang);
        // Destroy old recognition instance
        if (recognitionRef.current) {
            try { recognitionRef.current.abort(); } catch (e) { }
            recognitionRef.current = null;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;
            recognitionRef.current.lang = selectedLang;

            recognitionRef.current.onresult = (event) => {
                let currentTranscript = '';
                for (let i = 0; i < event.results.length; i++) {
                    currentTranscript += event.results[i][0].transcript;
                }
                setTranscript(currentTranscript);
                setInputText(currentTranscript);

                if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
                silenceTimerRef.current = setTimeout(() => {
                    if (recognitionRef.current) recognitionRef.current.stop();
                }, 2000);
            };

            recognitionRef.current.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                if (event.error === 'not-allowed') {
                    alert('Microphone access denied. Please enable it in browser settings.');
                }
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        }
    }, [selectedLang]);

    useEffect(() => {
        if (!isListening && transcript) {
            handleProcessText(transcript);
        }
    }, [isListening]);

    const handleLanguageChange = (langCode) => {
        setSelectedLang(langCode);
        setShowLangMenu(false);
        // Reset conversation for new language
        setMessages([{ role: 'bot', text: GREETINGS[langCode] }]);
        setSessionId(Math.random().toString(36).substring(7));
    };

    const toggleListening = () => {
        if (isListening) {
            if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
            recognitionRef.current.stop();
        } else {
            setTranscript('');
            setInputText('');
            recognitionRef.current.start();
            setIsListening(true);
        }
    };

    const handleProcessText = async (text) => {
        if (!text?.trim()) return;
        setIsProcessing(true);
        setMessages(prev => [...prev, { role: 'user', text }]);
        setInputText('');
        setTranscript('');

        try {
            const data = await processVoice(text, sessionId, selectedLang);
            setMessages(prev => [...prev, { role: 'bot', text: data.response }]);
            speakResponse(data.response);

            // Handle Session Reset
            if (data.shouldReset) {
                setTimeout(() => {
                    setMessages([
                        { role: 'bot', text: GREETINGS[selectedLang] }
                    ]);
                    setSessionId(Math.random().toString(36).substring(7));
                }, 3000);
            }
        } catch (error) {
            console.error('Error processing voice:', error);
            const errorMsg = selectedLang === 'kn-IN'
                ? 'ಕ್ಷಮಿಸಿ, ದೋಷ ಸಂಭವಿಸಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
                : selectedLang === 'hi-IN'
                    ? 'क्षमा करें, एक त्रुटि हुई। कृपया पुनः प्रयास करें।'
                    : "I'm sorry, I encountered an error. Please try again.";
            setMessages(prev => [...prev, { role: 'bot', text: errorMsg }]);
            speakResponse(errorMsg);
        } finally {
            setIsProcessing(false);
        }
    };

    const speakResponse = (text) => {
        synthesisRef.current.cancel(); // Stop any ongoing speech
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = selectedLang;

        // Try to find a voice matching the language
        const voices = synthesisRef.current.getVoices();
        const matchingVoice = voices.find(v => v.lang === selectedLang) || voices.find(v => v.lang.startsWith(selectedLang.split('-')[0]));
        if (matchingVoice) utterance.voice = matchingVoice;

        synthesisRef.current.speak(utterance);
    };

    const currentLang = LANGUAGES.find(l => l.code === selectedLang);

    return (
        <div className="flex flex-col h-[720px] max-w-3xl mx-auto rounded-3xl overflow-hidden border border-border relative"
            style={{ background: '#FFFFFF', boxShadow: '0 20px 60px rgba(37,99,235,0.12), 0 4px 20px rgba(249,115,22,0.08)' }}
        >
            {/* Ambient gradient top */}
            <div className="absolute top-0 left-0 right-0 h-44 pointer-events-none rounded-t-3xl"
                style={{ background: 'linear-gradient(135deg, #F97316 0%, #2563EB 100%)', opacity: 0.06 }} />

            {/* Header — orange to blue gradient */}
            <div className="relative z-10 p-6 flex items-center justify-between"
                style={{ background: 'linear-gradient(135deg, #F97316 0%, #FB923C 30%, #2563EB 100%)' }}
            >
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <div className="w-12 h-12 rounded-2xl bg-white/25 backdrop-blur-md flex items-center justify-center shadow-lg overflow-hidden">
                            <img src="/medivoice-logo.png" alt="MediVoice AI" className="w-full h-full object-cover" />
                        </div>
                        <span className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white ${isListening ? 'bg-yellow-300 animate-ping' : isProcessing ? 'bg-yellow-300' : 'bg-green-300'
                            }`} />
                    </div>
                    <div>
                        <h2 className="font-bold text-xl text-white font-display tracking-tight drop-shadow">MediVoice AI</h2>
                        <p className="text-xs font-semibold tracking-widest uppercase text-white/80">
                            {isListening ? '🔴 Listening...' : isProcessing ? '⚡ Thinking...' : '✦ Ready'}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    {/* Language Selector */}
                    <div className="relative">
                        <button
                            onClick={() => setShowLangMenu(!showLangMenu)}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-white/20 text-white border border-white/30 hover:bg-white/30 transition-all"
                        >
                            <Globe size={14} />
                            <span>{currentLang?.flag} {currentLang?.label}</span>
                        </button>
                        <AnimatePresence>
                            {showLangMenu && (
                                <motion.div
                                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-50 min-w-[160px]"
                                >
                                    {LANGUAGES.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => handleLanguageChange(lang.code)}
                                            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all hover:bg-slate-50 ${selectedLang === lang.code ? 'bg-blue-50 text-blue-600' : 'text-slate-700'
                                                }`}
                                        >
                                            <span className="text-base">{lang.flag}</span>
                                            <span>{lang.label}</span>
                                            {selectedLang === lang.code && (
                                                <span className="ml-auto text-blue-500 text-xs">✓</span>
                                            )}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="px-3 py-1.5 rounded-full text-xs font-bold bg-white/20 text-white border border-white/30">
                        AI · Voice · Text
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center text-white">
                        <Volume2 size={16} />
                    </div>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5" style={{ background: '#F8FBFF' }}>
                <AnimatePresence>
                    {messages.map((msg, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 16, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            {msg.role === 'bot' && (
                                <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center mt-1"
                                    style={{ background: 'linear-gradient(135deg, #F97316, #2563EB)' }}
                                >
                                    <Sparkles size={14} className="text-white" />
                                </div>
                            )}
                            <div className={`max-w-[82%] px-5 py-4 rounded-2xl text-sm leading-relaxed font-medium ${msg.role === 'user' ? 'rounded-tr-sm text-white' : 'rounded-tl-sm border border-border text-text-primary'
                                }`}
                                style={msg.role === 'user'
                                    ? { background: 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)', boxShadow: '0 4px 16px rgba(249,115,22,0.3)' }
                                    : { background: '#FFFFFF', color: '#1A2B4B' }
                                }
                            >
                                {msg.text}
                            </div>
                            {msg.role === 'user' && (
                                <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center mt-1 border border-border text-text-muted bg-white">
                                    <User size={14} />
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {/* Typing indicator */}
                    {isProcessing && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 justify-start">
                            <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center"
                                style={{ background: 'linear-gradient(135deg, #F97316, #2563EB)' }}
                            >
                                <Sparkles size={14} className="text-white" />
                            </div>
                            <div className="px-5 py-4 rounded-2xl rounded-tl-sm border border-border bg-white flex items-center gap-2">
                                {[0, 0.2, 0.4].map((delay, i) => (
                                    <motion.span key={i} className="w-2 h-2 rounded-full"
                                        style={{ background: '#F97316' }}
                                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 1, repeat: Infinity, delay }}
                                    />
                                ))}
                                <span className="text-xs font-bold tracking-widest uppercase ml-2 text-text-muted">Processing</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-border bg-white relative z-10">
                {/* Live transcript */}
                <AnimatePresence>
                    {isListening && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                            className="mb-4 px-4 py-2.5 rounded-xl text-sm font-semibold border border-orange-200 text-secondary"
                            style={{ background: '#FFF7ED' }}
                        >
                            🎙️ {transcript || (selectedLang === 'kn-IN' ? 'ನಿಮ್ಮ ಧ್ವನಿಗಾಗಿ ಕೇಳುತ್ತಿದೆ...' : selectedLang === 'hi-IN' ? 'आपकी आवाज़ सुन रहा हूँ...' : 'Listening for your voice...')}
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex items-center gap-3">
                    {/* Mic Button */}
                    <button
                        onClick={toggleListening}
                        disabled={isProcessing}
                        className={`w-14 h-14 rounded-2xl flex-shrink-0 flex items-center justify-center transition-all duration-300 ${isListening ? 'mic-active' : ''} disabled:opacity-50`}
                        style={isListening
                            ? { background: 'linear-gradient(135deg, #EF4444, #F97316)', boxShadow: '0 0 0 0 rgba(249,115,22,0.6)' }
                            : { background: 'linear-gradient(135deg, #F97316, #2563EB)', boxShadow: '0 8px 20px rgba(249,115,22,0.35)' }
                        }
                    >
                        {isListening ? <MicOff className="text-white" size={22} /> : <Mic className="text-white" size={22} />}
                    </button>

                    {/* Text Input */}
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            if (inputText.trim() && !isProcessing) handleProcessText(inputText);
                        }}
                        className="flex-1 flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-border bg-surface focus-within:border-primary/50 focus-within:shadow-sm transition-all"
                    >
                        <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder={isListening
                                ? (selectedLang === 'kn-IN' ? 'ಕೇಳುತ್ತಿದೆ...' : selectedLang === 'hi-IN' ? 'सुन रहा हूँ...' : 'Listening...')
                                : (selectedLang === 'kn-IN' ? 'ವೈದ್ಯರ ಬಗ್ಗೆ ಕೇಳಿ, ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ...' : selectedLang === 'hi-IN' ? 'डॉक्टर के बारे में पूछें, अपॉइंटमेंट बुक करें...' : 'Ask about doctors, book appointments...')
                            }
                            disabled={isProcessing || isListening}
                            className="flex-1 bg-transparent border-none focus:outline-none text-sm font-medium placeholder:text-text-muted placeholder:font-normal text-text-primary"
                        />
                        <button
                            type="submit"
                            disabled={!inputText.trim() || isProcessing || isListening}
                            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all disabled:opacity-30"
                            style={{ background: inputText.trim() ? 'linear-gradient(135deg, #F97316, #2563EB)' : '#EEF4FF' }}
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" />
                            </svg>
                        </button>
                    </form>
                </div>

                <p className="text-center text-[10px] font-bold uppercase tracking-[0.25em] mt-4 text-text-muted">
                    ✦ Powered by Gemini · Voice or Text ✦
                </p>
            </div>
        </div>
    );
};

export default VoiceAssistant;
