import { motion } from 'framer-motion';
import { TrendingUp, Activity, ShieldAlert } from 'lucide-react';

const ReputationCard = ({ score = 850 }) => {
    const getScoreColor = (score) => {
        if (score >= 800) return 'text-cyber-primary';
        if (score >= 600) return 'text-cyber-warning';
        return 'text-cyber-danger';
    };

    const getScoreLabel = (score) => {
        if (score >= 800) return 'EXCELLENT';
        if (score >= 600) return 'GOOD';
        return 'RISK DETECTED';
    };

    return (
        <div className="bg-cyber-800 rounded-xl p-6 border border-cyber-600 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h4 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Trust Score</h4>
                    <p className="text-xs text-gray-500 mt-1">AI-Powered Analysis</p>
                </div>
                <Activity className="w-5 h-5 text-gray-600" />
            </div>

            <div className="flex items-end space-x-2 mb-4">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className={`text-5xl font-mono font-bold ${getScoreColor(score)}`}
                >
                    {score}
                </motion.span>
                <span className="text-gray-500 pb-2 font-mono">/ 1000</span>
            </div>

            <div className="w-full bg-cyber-900 h-2 rounded-full overflow-hidden mb-4">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(score / 1000) * 100}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className={`h-full ${score >= 800 ? 'bg-cyber-primary' : score >= 600 ? 'bg-cyber-warning' : 'bg-cyber-danger'}`}
                />
            </div>

            <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-1.5">
                    <ShieldAlert className={`w-3 h-3 ${getScoreColor(score)}`} />
                    <span className={`font-bold ${getScoreColor(score)}`}>{getScoreLabel(score)}</span>
                </div>
                <div className="flex items-center space-x-1 text-cyber-primary">
                    <TrendingUp className="w-3 h-3" />
                    <span>+12 pts this week</span>
                </div>
            </div>
        </div>
    );
};

export default ReputationCard;
