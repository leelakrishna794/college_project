import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NavLink = ({ to, icon: Icon, text, active }) => {
    return (
        <Link to={to} className="block relative group">
            <div className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 ${active ? 'text-cyber-accent bg-cyber-accent/10 border border-cyber-accent/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                <Icon className={`w-5 h-5 ${active ? 'drop-shadow-[0_0_5px_rgba(0,255,157,0.5)]' : ''}`} />
                <span className="font-medium tracking-wide">{text}</span>

                {active && (
                    <motion.div
                        layoutId="activeTab"
                        className="absolute left-0 w-1 h-full bg-cyber-accent shadow-[0_0_10px_#00ff9d]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                    />
                )}
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 rounded-lg bg-cyber-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </Link>
    );
};

export default NavLink;
