import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mic, LogOut } from 'lucide-react';

const Header = ({ isAdmin, onLogout }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout && onLogout();
        navigate('/');
    };

    return (
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50">
            <div className="container mx-auto px-6 py-5 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3 text-2xl font-extrabold text-primary tracking-tight font-display">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                        <Mic className="text-white" size={20} />
                    </div>
                    MediVoice <span className="text-secondary">AI</span>
                </Link>
                <nav className="flex items-center gap-4">
                    <Link to="/" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors tracking-wide">ASSISTANT</Link>
                    <Link to="/admin" className="text-sm font-bold text-white bg-primary px-6 py-2.5 rounded-full hover:shadow-xl hover:shadow-primary/20 transition-all">ADMIN PORTAL</Link>
                    {isAdmin && (
                        <button onClick={handleLogout} className="flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-600 bg-red-50 px-4 py-2.5 rounded-full hover:bg-red-100 transition-all">
                            <LogOut size={16} /> Logout
                        </button>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;

