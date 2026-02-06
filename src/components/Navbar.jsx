import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Shield, Activity, User, Settings as SettingsIcon, List, Wallet, Menu, X, Home, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Reputation', path: '/reputation', icon: Activity },
        { name: 'Profile', path: '/profile', icon: User },
        { name: 'Activity', path: '/activity', icon: List },
        { name: 'Settings', path: '/settings', icon: SettingsIcon },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="border-b border-cyber-700 bg-cyber-900/80 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="bg-cyber-accent/10 p-2 rounded-lg group-hover:bg-cyber-accent/20 transition-colors">
                            <Shield className="w-6 h-6 text-cyber-accent" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white">
                            Secure<span className="text-cyber-accent">Auth</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`relative px-1 py-1 text-sm font-medium transition-colors duration-300 ${isActive(link.path)
                                    ? 'text-cyber-accent'
                                    : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                {link.name}
                                {isActive(link.path) && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyber-accent shadow-[0_0_10px_rgba(0,243,255,0.7)]"
                                    />
                                )}
                            </Link>
                        ))}

                        <Link to="/login" className="flex items-center space-x-2 bg-cyber-800 hover:bg-cyber-700 border border-cyber-600 text-cyber-primary px-4 py-2 rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,255,157,0.3)]">
                            <Wallet className="w-4 h-4" />
                            <span className="text-sm font-semibold">Login / Connect</span>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-400 hover:text-white focus:outline-none"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-cyber-800 border-b border-cyber-700 overflow-hidden"
                    >
                        <div className="px-4 py-4 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`block text-base font-medium ${isActive(link.path)
                                        ? 'text-cyber-accent'
                                        : 'text-gray-400 hover:text-white'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                to="/login"
                                onClick={() => setIsOpen(false)}
                                className="w-full flex items-center justify-center space-x-2 bg-cyber-900 border border-cyber-600 text-cyber-primary px-4 py-2 rounded-lg"
                            >
                                <Wallet className="w-4 h-4" />
                                <span className="text-sm font-semibold">Login / Connect</span>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
