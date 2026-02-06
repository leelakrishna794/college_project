import { useState } from 'react';
import { Wallet, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WalletConnect = ({ onConnect }) => {
    const [status, setStatus] = useState('idle'); // idle, connecting, connected, error
    const [account, setAccount] = useState('');

    const connectWallet = async () => {
        setStatus('connecting');
        // Simulate delay
        setTimeout(() => {
            // Mock successful connection
            const mockAccount = '0x71C...9A23';
            setStatus('connected');
            setAccount(mockAccount);
            if (onConnect) onConnect(mockAccount);
        }, 1500);
    };

    return (
        <div className="w-full">
            <AnimatePresence mode="wait">
                {status === 'idle' && (
                    <motion.button
                        key="connect-btn"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        onClick={connectWallet}
                        className="w-full flex items-center justify-center space-x-3 bg-cyber-800 hover:bg-cyber-700 border border-cyber-600 text-cyber-primary px-6 py-4 rounded-xl transition-all duration-300 group hover:shadow-[0_0_20px_rgba(0,255,157,0.2)]"
                    >
                        <div className="p-2 bg-cyber-900 rounded-lg group-hover:scale-110 transition-transform">
                            <Wallet className="w-6 h-6" />
                        </div>
                        <span className="text-lg font-semibold tracking-wide">Connect MetaMask</span>
                    </motion.button>
                )}

                {status === 'connecting' && (
                    <motion.div
                        key="connecting"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="w-full bg-cyber-800/50 border border-cyber-600/50 px-6 py-4 rounded-xl flex items-center justify-center space-x-3"
                    >
                        <Loader className="w-5 h-5 text-cyber-accent animate-spin" />
                        <span className="text-cyber-accent font-medium animate-pulse">Establishing Secure Connection...</span>
                    </motion.div>
                )}

                {status === 'connected' && (
                    <motion.div
                        key="connected"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full bg-cyber-900/80 border border-cyber-primary/30 px-6 py-4 rounded-xl flex items-center justify-between group hover:border-cyber-primary/60 transition-colors"
                    >
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-cyber-primary/10 rounded-full text-cyber-primary">
                                <CheckCircle className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs text-cyber-primary uppercase tracking-wider font-bold">Wallet Connected</p>
                                <p className="text-gray-300 font-mono text-sm">{account}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => { setStatus('idle'); setAccount(''); }}
                            className="text-gray-500 hover:text-red-400 text-xs transition-colors"
                        >
                            Disconnect
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default WalletConnect;
