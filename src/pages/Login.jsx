import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, ArrowLeft, Key, UserCheck, ShieldCheck } from 'lucide-react';
import WalletConnect from '../components/WalletConnect';
import FaceCapture from '../components/FaceCapture';
import VoiceAuth from '../components/VoiceAuth';
import PasswordAuth from '../components/PasswordAuth'; // NEW

const Login = () => {
    const [step, setStep] = useState(1);
    const navigate = useNavigate();

    const handleWalletConnect = (account) => {
        setTimeout(() => setStep(2), 500);
    };

    const handleFaceCapture = () => {
        setTimeout(() => setStep(3), 1000);
    };

    const handleVoiceVerified = () => {
        setStep(4);
    };

    const handlePasswordVerified = () => {
        setStep(5);
        setTimeout(() => {
            navigate('/dashboard');
        }, 2000);
    };

    return (
        <div className="max-w-md mx-auto py-12 px-4">
            <div className="mb-8">
                <Link to="/" className="inline-flex items-center text-sm text-gray-500 hover:text-white transition-colors mb-4">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
                </Link>
                <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
                <p className="text-gray-400">Authenticate to access your Zero-Trust Identity Dashboard.</p>
            </div>

            <div className="bg-cyber-800/50 border border-cyber-700 rounded-2xl p-6 backdrop-blur-md shadow-2xl relative overflow-hidden">
                {step === 1 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <div className="mb-6 flex items-center space-x-2 text-cyber-primary">
                            <LogIn className="w-5 h-5" />
                            <span className="font-medium">Step 1: Wallet Signature</span>
                        </div>
                        <WalletConnect onConnect={handleWalletConnect} />
                        <div className="mt-6 text-center">
                            <span className="text-sm text-gray-500">Don't have an ID? </span>
                            <Link to="/register" className="text-sm text-cyber-accent hover:underline">Register now</Link>
                        </div>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <div className="mb-6 flex items-center space-x-2 text-cyber-primary">
                            <UserCheck className="w-5 h-5" />
                            <span className="font-medium">Step 2: Biometric Match</span>
                        </div>
                        <FaceCapture onCapture={handleFaceCapture} />
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <div className="mb-6 flex items-center space-x-2 text-cyber-primary">
                            <Key className="w-5 h-5" />
                            <span className="font-medium">Step 3: Voice Authorization</span>
                        </div>
                        <VoiceAuth onVerified={handleVoiceVerified} />
                    </motion.div>
                )}

                {step === 4 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <div className="mb-6 flex items-center space-x-2 text-cyber-primary">
                            <ShieldCheck className="w-5 h-5" />
                            <span className="font-medium">Step 4: Master Key</span>
                        </div>
                        <PasswordAuth onAuthenticated={handlePasswordVerified} />
                    </motion.div>
                )}

                {step === 5 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-10"
                    >
                        <div className="relative w-20 h-20 mx-auto mb-6">
                            <div className="absolute inset-0 border-4 border-cyber-600 rounded-full animate-spin-slow"></div>
                            <div className="absolute inset-0 border-t-4 border-cyber-accent rounded-full animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Key className="w-8 h-8 text-cyber-accent" />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Decrypting Credentials</h3>
                        <p className="text-gray-400 text-sm">Retrieving your encrypted identity from IPFS...</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Login;
