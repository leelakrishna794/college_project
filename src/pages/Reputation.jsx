import { motion } from 'framer-motion';
import { TrendingUp, Award, Calendar, AlertTriangle } from 'lucide-react';

const Reputation = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Reputation Analytics</h1>
                <p className="text-gray-400">Detailed breakdown of your AI-calculated trust score.</p>
            </div>

            {/* Main Score Large Display */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="md:col-span-2 bg-gradient-to-r from-cyber-800 to-cyber-900 border border-cyber-600 rounded-2xl p-8 flex items-center justify-between">
                    <div>
                        <p className="text-gray-400 text-sm font-medium uppercase mb-1">Current Trust Score</p>
                        <h2 className="text-6xl font-mono font-bold text-cyber-primary">875</h2>
                        <div className="flex items-center space-x-2 mt-2 text-cyber-primary bg-cyber-primary/10 inline-block px-2 py-1 rounded text-sm">
                            <TrendingUp className="w-4 h-4" />
                            <span>Top 5% of Network</span>
                        </div>
                    </div>
                    <div className="hidden sm:block">
                        {/* Simple visual graph representation */}
                        <div className="flex items-end space-x-1 h-24">
                            {[40, 65, 50, 80, 75, 90, 85].map((h, i) => (
                                <div
                                    key={i}
                                    className="w-4 bg-cyber-primary/20 rounded-t-sm"
                                    style={{ height: `${h}%` }}
                                ></div>
                            ))}
                            <div className="w-4 bg-cyber-primary rounded-t-sm h-full animate-pulse"></div>
                        </div>
                    </div>
                </div>

                <div className="bg-cyber-800 border border-cyber-600 rounded-2xl p-6 flex flex-col justify-center">
                    <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mb-4 text-yellow-500">
                        <Award className="w-6 h-6" />
                    </div>
                    <h3 className="text-white font-bold text-lg">Identity Veteran</h3>
                    <p className="text-gray-400 text-sm mt-1">Badge earned for maintaining &gt;800 score for 6 months.</p>
                </div>
            </div>

            {/* History Table */}
            <div className="bg-cyber-800/30 border border-cyber-700 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-cyber-700">
                    <h3 className="text-white font-bold">Score History</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-cyber-900/50 text-gray-500 text-xs uppercase">
                            <tr>
                                <th className="px-6 py-4 font-medium">Event</th>
                                <th className="px-6 py-4 font-medium">Date</th>
                                <th className="px-6 py-4 font-medium">Impact</th>
                                <th className="px-6 py-4 font-medium">New Score</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-cyber-700/50 text-sm">
                            <tr className="hover:bg-cyber-800/50 transition-colors">
                                <td className="px-6 py-4 text-white">Successful Loan Repayment (DeFi)</td>
                                <td className="px-6 py-4 text-gray-400 flex items-center"><Calendar className="w-3 h-3 mr-2" /> Jan 22, 2026</td>
                                <td className="px-6 py-4 text-cyber-primary font-medium">+15</td>
                                <td className="px-6 py-4 text-white font-mono">875</td>
                            </tr>
                            <tr className="hover:bg-cyber-800/50 transition-colors">
                                <td className="px-6 py-4 text-white">Biometric Re-verification</td>
                                <td className="px-6 py-4 text-gray-400 flex items-center"><Calendar className="w-3 h-3 mr-2" /> Jan 15, 2026</td>
                                <td className="px-6 py-4 text-cyber-primary font-medium">+5</td>
                                <td className="px-6 py-4 text-white font-mono">860</td>
                            </tr>
                            <tr className="hover:bg-cyber-800/50 transition-colors">
                                <td className="px-6 py-4 text-white">Suspicious IP Detected</td>
                                <td className="px-6 py-4 text-gray-400 flex items-center"><AlertTriangle className="w-3 h-3 mr-2 text-yellow-500" /> Jan 10, 2026</td>
                                <td className="px-6 py-4 text-cyber-danger font-medium">-10</td>
                                <td className="px-6 py-4 text-white font-mono">855</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Reputation;
