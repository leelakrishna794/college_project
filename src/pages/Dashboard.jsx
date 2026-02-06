import { motion } from 'framer-motion';
import { Settings, Shield, Activity, User } from 'lucide-react';
import DIDCard from '../components/DIDCard';
import ReputationCard from '../components/ReputationCard';
import ConsentManager from '../components/ConsentManager';
import { useUser } from '../context/UserContext';

const Dashboard = () => {
    const { user } = useUser();

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-6xl mx-auto"
        >
            <header className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Identity Dashboard</h1>
                    <p className="text-gray-400 text-sm">Manage your decentralized identity and reputation.</p>
                </div>
                <div className="flex space-x-4">
                    {/* Actions or secondary nav could go here */}
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Left Column: Identity Card */}
                <motion.div variants={item} className="lg:col-span-4 space-y-8">
                    <section>
                        <div className="flex items-center space-x-2 mb-4 text-cyber-accent">
                            <User className="w-5 h-5" />
                            <h2 className="font-bold tracking-wide text-sm uppercase">Your DID Passport</h2>
                        </div>
                        <DIDCard user={user} />
                    </section>

                    <section className="bg-cyber-800/30 border border-cyber-700 rounded-xl p-5">
                        <h3 className="text-white font-medium mb-3">Recent Activity</h3>
                        <ul className="space-y-3">
                            {[1, 2, 3].map((i) => (
                                <li key={i} className="flex items-start space-x-3 text-sm">
                                    <div className="w-1.5 h-1.5 rounded-full bg-cyber-primary mt-1.5"></div>
                                    <div>
                                        <p className="text-gray-300">Authentication request approved for <span className="text-white">DeFi Portal</span></p>
                                        <p className="text-xs text-gray-500">2 mins ago</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>
                </motion.div>

                {/* Right Column: Reputation & Settings */}
                <motion.div variants={item} className="lg:col-span-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <section>
                            <div className="flex items-center space-x-2 mb-4 text-cyber-primary">
                                <Activity className="w-5 h-5" />
                                <h2 className="font-bold tracking-wide text-sm uppercase">Reputation Status</h2>
                            </div>
                            <ReputationCard score={875} />
                        </section>

                        <section>
                            <div className="flex items-center space-x-2 mb-4 text-cyber-warning">
                                <Shield className="w-5 h-5" />
                                <h2 className="font-bold tracking-wide text-sm uppercase">Security Level</h2>
                            </div>
                            <div className="bg-cyber-800 rounded-xl p-6 border border-cyber-600 h-[210px] flex flex-col justify-center items-center text-center">
                                <div className="relative w-24 h-24 mb-4">
                                    <svg className="w-full h-full" viewBox="0 0 36 36">
                                        <path
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                            fill="none"
                                            stroke="#1a1a1a"
                                            strokeWidth="2"
                                        />
                                        <path
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                            fill="none"
                                            stroke="#00ff9d"
                                            strokeWidth="2"
                                            strokeDasharray="100, 100"
                                            className="animate-spin-slow origin-center"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-2xl font-bold text-white">A+</span>
                                    </div>
                                </div>
                                <p className="text-white font-medium">Maximum Security</p>
                                <p className="text-xs text-gray-500">Zero Trust Policy Active</p>
                            </div>
                        </section>
                    </div>

                    <section>
                        <div className="flex items-center space-x-2 mb-4 text-gray-400">
                            <Settings className="w-5 h-5" />
                            <h2 className="font-bold tracking-wide text-sm uppercase">Consent Management</h2>
                        </div>
                        <ConsentManager />
                    </section>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Dashboard;
