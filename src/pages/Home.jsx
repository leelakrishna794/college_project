import { Link } from 'react-router-dom';
import { Shield, Lock, Cpu, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <div className="relative overflow-hidden">
            {/* Background gradients */}
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyber-primary/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute top-40 -right-40 w-96 h-96 bg-cyber-accent/20 rounded-full blur-[100px] pointer-events-none" />

            {/* Hero Section */}
            <section className="py-20 lg:py-32 flex flex-col items-center text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center space-x-2 bg-cyber-800/80 border border-cyber-600 px-4 py-1.5 rounded-full mb-8">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-accent"></span>
                        </span>
                        <span className="text-sm font-medium text-cyber-accent tracking-wide uppercase">System Operational</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight max-w-4xl mx-auto">
                        Decentralized Identity for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-cyber-primary">Zero-Trust Era</span>
                    </h1>

                    <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
                        Self-healing digital identity management powered by AI and secured by blockchain.
                        Resistant to deepfakes with multimodal biometric verification.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                        <Link
                            to="/register"
                            className="group relative px-8 py-4 bg-cyber-accent text-cyber-900 font-bold rounded-xl overflow-hidden hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all duration-300 w-full sm:w-auto"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            <span className="relative flex items-center justify-center">
                                Get Your DID <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Link>
                        <Link
                            to="/login"
                            className="px-8 py-4 bg-transparent border border-gray-600 text-white font-medium rounded-xl hover:bg-white/5 hover:border-white transition-all duration-300 w-full sm:w-auto"
                        >
                            I have an Identity
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Features Grid */}
            <section className="py-20 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                <FeatureCard
                    icon={Shield}
                    title="Zero-Trust Architecture"
                    desc="Verify explicitly, least privilege access. No one is trusted by default, inside or outside the network."
                    delay={0.2}
                />
                <FeatureCard
                    icon={Cpu}
                    title="AI-Powered Defense"
                    desc="Self-healing mechanisms that detect anomalies and predictive cyber defense against threats."
                    delay={0.4}
                />
                <FeatureCard
                    icon={Lock}
                    title="Biometric Security"
                    desc="Deepfake-resistant multimodal biometrics ensuring that you are the only one who can access your identity."
                    delay={0.6}
                />
            </section>
        </div>
    );
};

const FeatureCard = ({ icon: Icon, title, desc, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        className="bg-cyber-800/50 border border-cyber-700 p-8 rounded-2xl hover:border-cyber-primary/50 transition-colors group"
    >
        <div className="w-14 h-14 bg-cyber-900 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-cyber-600 group-hover:border-cyber-primary/50">
            <Icon className="w-7 h-7 text-cyber-primary" />
        </div>
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyber-accent transition-colors">{title}</h3>
        <p className="text-gray-400 leading-relaxed">
            {desc}
        </p>
    </motion.div>
)

export default Home;
