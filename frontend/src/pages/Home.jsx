import React from 'react';
import VoiceAssistant from '../components/VoiceAssistant';
import { ShieldCheck, Clock, Activity, Calendar } from 'lucide-react';

const Home = () => {
    return (
        <div className="space-y-24 py-16">
            <section className="text-center space-y-8">
                <div className="inline-block px-4 py-1.5 bg-surface rounded-full text-xs font-bold text-primary tracking-widest uppercase mb-4 animate-in fade-in slide-in-from-bottom-2">
                    India's Leading AI Voice Assistant
                </div>
                <h1 className="text-6xl md:text-7xl font-extrabold text-slate-900 tracking-tight font-display max-w-4xl mx-auto leading-[1.1]">
                    Medical Intelligence, <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Reimagined with Voice.</span>
                </h1>
                <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
                    A full-stack sovereign voice assistant for healthcare. Book, cancel, and manage appointments with natural language.
                </p>
            </section>

            <section className="relative">
                <div className="absolute -z-10 inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 blur-3xl rounded-full"></div>
                <VoiceAssistant />
            </section>

            <section className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                    { icon: <Clock className="text-primary" />, title: 'Real-time', desc: 'Instant voice-to-logic conversion.' },
                    { icon: <ShieldCheck className="text-primary" />, title: 'Secure', desc: 'Enterprise-grade data sovereignty.' },
                    { icon: <Activity className="text-secondary" />, title: 'Adaptive', desc: 'Learns from medical contexts.' },
                    { icon: <Calendar className="text-secondary" />, title: 'Integrated', desc: 'Syncs with existing schedules.' }
                ].map((feat, i) => (
                    <div key={i} className="bg-white p-10 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <div className="w-14 h-14 bg-surface rounded-2xl flex items-center justify-center mb-6">
                            {feat.icon}
                        </div>
                        <h3 className="font-bold text-lg text-slate-900 mb-3 font-display">{feat.title}</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">{feat.desc}</p>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default Home;
