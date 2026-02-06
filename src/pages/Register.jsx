import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ChevronRight } from 'lucide-react';
import WalletConnect from '../components/WalletConnect';
import FaceCapture from '../components/FaceCapture';
import VoiceAuth from '../components/VoiceAuth';
import PasswordAuth from '../components/PasswordAuth'; // NEW

const Register = () => {
    const [step, setStep] = useState(1);
    const [wallet, setWallet] = useState(null);
    const navigate = useNavigate();

    const handleWalletConnect = (account) => {
        setWallet(account);
        setTimeout(() => setStep(2), 1000);
    };

    const handleFaceCapture = () => {
        setTimeout(() => setStep(3), 1000); // Go to Voice Auth
    };

    const handleVoiceVerified = () => {
        setTimeout(() => setStep(4), 1000); // Go to Password Auth
    };

    const handlePasswordSet = () => {
        setTimeout(() => setStep(5), 1000); // Go to Complete
    };

    const handleComplete = () => {
        navigate('/dashboard');
    };

    return (
        <div className="max-w-2xl mx-auto py-10">
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-12 relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-cyber-800 z-0"></div>
                <div className={`absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-cyber-accent z-0 transition-all duration-500`} style={{ width: `${(step - 1) * 25}%` }}></div>

                {[1, 2, 3, 4, 5].map((s) => (
                    <div key={s} className="relative z-10 flex flex-col items-center">
                        <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-4 transition-all duration-300
              ${step >= s
                                    ? 'bg-cyber-900 border-cyber-accent text-cyber-accent'
                                    : 'bg-cyber-800 border-cyber-700 text-gray-500'}`}
                        >
                            {step > s ? <Check className="w-5 h-5" /> : s}
                        </div>
                        <span className={`text-xs mt-2 font-medium uppercase tracking-wider ${step >= s ? 'text-cyber-accent' : 'text-gray-600'}`}>
                            {s === 1 ? 'Connect' : s === 2 ? 'Face' : s === 3 ? 'Voice' : s === 4 ? 'Key' : 'Done'}
                        </span>
                    </div>
                ))}
            </div>

            <div className="bg-cyber-800/30 border border-cyber-700 p-8 rounded-2xl backdrop-blur-sm">
                {step === 1 && (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                    >
                        <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
                        <p className="text-gray-400 mb-8">Link your Web3 wallet to generate your decentralized identifier (DID).</p>
                        <WalletConnect onConnect={handleWalletConnect} />
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                    >
                        <h2 className="text-2xl font-bold text-white mb-2">Biometric Verification</h2>
                        <p className="text-gray-400 mb-8">Scan your face to link your biological signature to your DID. Deepfake protected.</p>
                        <FaceCapture onCapture={handleFaceCapture} />
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                    >
                        <h2 className="text-2xl font-bold text-white mb-2">Voice Print</h2>
                        <p className="text-gray-400 mb-8">Record your voice to generate a unique sonic signature.</p>
                        <VoiceAuth onVerified={handleVoiceVerified} />
                    </motion.div>
                )}

                {step === 4 && (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                    >
                        <h2 className="text-2xl font-bold text-white mb-2">Master Key</h2>
                        <p className="text-gray-400 mb-8">Set a strong encryption password for your identity vault.</p>
                        <PasswordAuth onAuthenticated={handlePasswordSet} />
                    </motion.div>
                )}

                {step === 5 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-8"
                    >
                        <div className="w-24 h-24 bg-gradient-to-tr from-cyber-primary to-cyber-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(0,255,157,0.4)]">
                            <Check className="w-12 h-12 text-cyber-900 stroke-[3]" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-4">Registration Complete</h2>
                        <p className="text-gray-400 mb-8 max-w-md mx-auto">
                            Your decentralized identity has been minted on the blockchain. You now have full sovereign control over your digital presence.
                        </p>

                        <button
                            onClick={handleComplete}
                            className="px-8 py-3 bg-white text-cyber-900 font-bold rounded-lg hover:bg-gray-200 transition-colors flex items-center mx-auto"
                        >
                            Go to Dashboard <ChevronRight className="ml-2 w-5 h-5" />
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Register;
