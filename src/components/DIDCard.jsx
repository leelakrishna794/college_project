import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Shield, Share2, QrCode, Fingerprint, Globe } from 'lucide-react';
import QRCode from 'react-qr-code';

const DIDCard = ({ did = "did:ethr:0x123...abc", user = { name: "Alex Cipher", role: "Security Architect", level: 4 } }) => {
    const [copied, setCopied] = useState(false);
    const [showQR, setShowQR] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(did);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.div
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative w-full max-w-sm mx-auto perspective-1000 group"
        >
            <div className="relative bg-gradient-to-br from-cyber-800 to-cyber-900 rounded-xl overflow-hidden border border-cyber-600/50 shadow-[0_0_30px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_40px_rgba(0,243,255,0.2)] transition-shadow duration-500">

                {/* Holographic Overlay Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-cyber-accent/5 to-purple-500/5 opacity-50 z-20 pointer-events-none group-hover:opacity-75 transition-opacity" />
                <div className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/10 to-transparent rotate-45 group-hover:animate-shine z-30" />

                {/* Header */}
                <div className="p-6 pb-0 relative z-10">
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center space-x-2">
                            <Shield className="w-8 h-8 text-cyber-accent" />
                            <div>
                                <h3 className="text-white font-bold tracking-wider">DID PASSPORT</h3>
                                <p className="text-[10px] text-cyber-accent tracking-[0.2em]">DECENTRALIZED ID</p>
                            </div>
                        </div>
                        <QrCode className="w-12 h-12 text-white/80 bg-white/5 p-1 rounded" />
                    </div>

                    {/* Photo & Basic Info */}
                    <div className="flex space-x-4 mb-6">
                        <div className="w-24 h-28 bg-gray-700 rounded-lg overflow-hidden border-2 border-cyber-600 relative">
                            <img
                                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                                alt="Profile"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                            />
                            <div className="absolute inset-0 bg-cyber-accent/20 mix-blend-overlay"></div>
                        </div>
                        <div className="flex-1 space-y-2">
                            <div>
                                <p className="text-[10px] text-gray-500 uppercase tracking-wider">Identity Holder</p>
                                <p className="text-white font-mono font-bold text-lg">{user.name || 'Anonymous User'}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-500 uppercase tracking-wider">DID Key</p>
                                <p className="text-cyber-accent font-mono text-xs truncate w-32">{user.did || did}</p>
                            </div>
                            <div className="pt-2">
                                <div className="inline-flex items-center space-x-1 bg-cyber-primary/10 px-2 py-0.5 rounded text-cyber-primary text-[10px] border border-cyber-primary/20">
                                    <CheckCircleIcon className="w-3 h-3" />
                                    <span>VERIFIED</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Data */}
                <div className="bg-cyber-950/50 p-4 border-t border-cyber-700 backdrop-blur-sm relative z-10">
                    <div className="flex justify-between items-center">
                        <div className="flex space-x-4">
                            <div className="flex items-center space-x-2">
                                <Fingerprint className="w-4 h-4 text-gray-500" />
                                <div>
                                    <p className="text-[10px] text-gray-500">Biometrics</p>
                                    <p className="text-xs text-white">Secured</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Globe className="w-4 h-4 text-gray-500" />
                                <div>
                                    <p className="text-[10px] text-gray-500">Network</p>
                                    <p className="text-xs text-white">Mainnet</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex space-x-2">
                            <button
                                onClick={() => setShowQR(!showQR)}
                                className="p-2 hover:bg-cyber-accent/10 rounded-full transition-colors group relative"
                                title="Show QR Code"
                            >
                                <QrCode className="w-4 h-4 text-cyber-accent" />
                            </button>
                            <button
                                onClick={handleCopy}
                                className="p-2 hover:bg-cyber-accent/10 rounded-full transition-colors"
                            >
                                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-cyber-accent" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* QR Code Overlay */}
                {showQR && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute inset-0 bg-cyber-900/95 backdrop-blur-xl z-50 flex flex-col items-center justify-center p-6"
                    >
                        <div className="bg-white p-4 rounded-xl mb-4 shadow-[0_0_30px_rgba(0,255,157,0.3)]">
                            <QRCode value={did} size={150} level="H" />
                        </div>
                        <p className="text-white font-mono text-xs mb-4 max-w-[200px] truncate">{did}</p>
                        <button
                            onClick={() => setShowQR(false)}
                            className="text-cyber-accent text-sm hover:underline"
                        >
                            Close to return
                        </button>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

const CheckCircleIcon = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        {...props}
    >
        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
    </svg>
)

export default DIDCard;
