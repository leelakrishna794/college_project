import { useState, useRef } from 'react';
import { Mic, MicOff, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const VoiceAuth = ({ onVerified }) => {
    const [recording, setRecording] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [error, setError] = useState(null);

    const startRecording = () => {
        setRecording(true);
        setError(null);

        // Simulate recording for 3 seconds
        setTimeout(() => {
            setRecording(false);
            setAnalyzing(true);

            // Simulate analysis
            setTimeout(() => {
                setAnalyzing(false);
                if (onVerified) onVerified();
            }, 2000);
        }, 3000);
    };

    return (
        <div className="w-full bg-cyber-800/50 border border-cyber-600 rounded-xl p-6 text-center">
            <div className="mb-4">
                <h3 className="text-white font-medium mb-1">Voice Verification</h3>
                <p className="text-gray-400 text-xs">Please say "Verify my identity"</p>
            </div>

            <div className="relative h-32 flex items-center justify-center mb-6 bg-cyber-900 rounded-lg overflow-hidden">
                {recording ? (
                    <div className="flex items-center space-x-1">
                        {[...Array(10)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="w-2 bg-cyber-accent rounded-full"
                                animate={{
                                    height: [10, Math.random() * 60 + 20, 10],
                                }}
                                transition={{
                                    duration: 0.5,
                                    repeat: Infinity,
                                    delay: i * 0.1,
                                }}
                            />
                        ))}
                    </div>
                ) : analyzing ? (
                    <div className="flex flex-col items-center">
                        <Activity className="w-8 h-8 text-cyber-warning animate-pulse mb-2" />
                        <span className="text-xs text-cyber-warning font-mono">Matching Voice Print...</span>
                    </div>
                ) : (
                    <div className="w-full h-full flex items-center justify-center opacity-30">
                        <div className="w-full h-0.5 bg-gray-600"></div>
                    </div>
                )}
            </div>

            <button
                onClick={recording ? null : startRecording}
                disabled={recording || analyzing}
                className={`w-full py-3 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all duration-300
          ${recording
                        ? 'bg-red-500/20 text-red-500 border border-red-500/50'
                        : analyzing
                            ? 'bg-cyber-warning/20 text-cyber-warning border border-cyber-warning/50'
                            : 'bg-cyber-800 hover:bg-cyber-700 text-white border border-cyber-600'
                    }`}
            >
                {recording ? (
                    <>
                        <MicOff className="w-4 h-4" />
                        <span>Recording...</span>
                    </>
                ) : analyzing ? (
                    <span>Processing...</span>
                ) : (
                    <>
                        <Mic className="w-4 h-4" />
                        <span>Start Voice Capture</span>
                    </>
                )}
            </button>

            {error && (
                <p className="text-red-400 text-xs mt-3">{error}</p>
            )}
        </div>
    );
};

export default VoiceAuth;
