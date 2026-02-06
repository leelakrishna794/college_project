import { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, RefreshCw, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const FaceCapture = ({ onCapture }) => {
    const [scanning, setScanning] = useState(false);
    const [captured, setCaptured] = useState(false);
    const webcamRef = useRef(null);

    const capture = useCallback(() => {
        setScanning(true);
        // Simulate processing time
        setTimeout(() => {
            const imageSrc = webcamRef.current.getScreenshot();
            console.log('Face captured:', imageSrc ? 'Success' : 'Failed');
            setScanning(false);
            setCaptured(true);
            if (onCapture) onCapture();
        }, 2000);
    }, [webcamRef, onCapture]);

    return (
        <div className="w-full relative overflow-hidden rounded-2xl border-2 border-dashed border-cyber-600 bg-cyber-900/50 min-h-[350px] flex flex-col items-center justify-center p-4 group hover:border-cyber-accent/50 transition-colors">

            {!captured ? (
                <>
                    <div className="relative w-full max-w-sm aspect-video mb-6 rounded-lg overflow-hidden border border-cyber-700 bg-black">
                        <Webcam
                            audio={false}
                            ref={webcamRef}
                            screenshotFormat="image/jpeg"
                            className="w-full h-full object-cover opacity-80"
                            videoConstraints={{ facingMode: "user" }}
                        />

                        {/* Scanner Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-48 h-48 border-2 border-cyber-accent/50 rounded-full relative">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-cyber-accent"></div>
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -mb-1 w-2 h-2 bg-cyber-accent"></div>
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 -ml-1 w-2 h-2 bg-cyber-accent"></div>
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 -mr-1 w-2 h-2 bg-cyber-accent"></div>

                                {scanning && (
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-accent/30 to-transparent"
                                        initial={{ top: '-100%' }}
                                        animate={{ top: '100%' }}
                                        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                                    />
                                )}
                            </div>
                        </div>
                    </div>

                    <p className="text-gray-400 mb-6 text-center text-sm">
                        {scanning ? 'Analyzing biometric features...' : 'Position your face within the frame'}
                    </p>

                    <button
                        onClick={capture}
                        disabled={scanning}
                        className={`
              flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300
              ${scanning
                                ? 'bg-cyber-800 text-cyber-accent cursor-wait'
                                : 'bg-cyber-accent text-cyber-900 hover:bg-white hover:shadow-[0_0_15px_rgba(0,243,255,0.5)]'}
            `}
                    >
                        {scanning ? (
                            <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                <span>Verifying...</span>
                            </>
                        ) : (
                            <>
                                <Camera className="w-4 h-4" />
                                <span>Capture & Verify</span>
                            </>
                        )}
                    </button>
                </>
            ) : (
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center"
                >
                    <div className="w-20 h-20 bg-cyber-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-cyber-primary/50 text-cyber-primary">
                        <ShieldCheck className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Face ID Confirmed</h3>
                    <p className="text-gray-400 text-sm mb-6">Biometric signature matched on-chain</p>
                    <button
                        onClick={() => setCaptured(false)}
                        className="text-cyber-accent hover:text-white text-sm underline"
                    >
                        Retake Photo
                    </button>
                </motion.div>
            )}
        </div>
    );
};

export default FaceCapture;
