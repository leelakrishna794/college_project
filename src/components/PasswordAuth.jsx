import { useState } from 'react';
import { Lock, Eye, EyeOff, KeyRound } from 'lucide-react';
import { motion } from 'framer-motion';

const PasswordAuth = ({ onAuthenticated }) => {
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password.length > 5) {
            onAuthenticated();
        } else {
            setError('Invalid Master Key');
        }
    };

    return (
        <div className="w-full max-w-sm mx-auto">
            <div className="bg-cyber-900/50 border border-cyber-600 rounded-xl p-6 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-cyber-accent opacity-50 group-hover:opacity-100 transition-opacity"></div>

                <div className="flex items-center justify-center mb-6">
                    <div className="w-12 h-12 bg-cyber-800 rounded-full flex items-center justify-center border border-cyber-600">
                        <KeyRound className="w-6 h-6 text-cyber-accent" />
                    </div>
                </div>

                <h3 className="text-xl font-bold text-white text-center mb-1">Master Key</h3>
                <p className="text-gray-400 text-xs text-center mb-6">Enter your encryption password</p>

                <form onSubmit={handleSubmit}>
                    <div className="relative mb-4">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-4 w-4 text-cyber-accent" />
                        </div>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setError('');
                            }}
                            className="bg-cyber-950 border border-cyber-700 text-white text-sm rounded-lg focus:ring-cyber-accent focus:border-cyber-accent block w-full pl-10 p-2.5 placeholder-gray-500 transition-all"
                            placeholder="••••••••"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-white"
                        >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                    </div>

                    {error && (
                        <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-500 text-xs mb-4 text-center"
                        >
                            {error}
                        </motion.p>
                    )}

                    <button
                        type="submit"
                        className="w-full text-cyber-900 bg-cyber-accent hover:bg-white focus:ring-4 focus:outline-none focus:ring-cyber-primary/30 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-all duration-300 shadow-[0_0_10px_rgba(0,255,157,0.2)]"
                    >
                        Decrypt Identity
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PasswordAuth;
