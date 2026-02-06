import { Shield, Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-cyber-900 border-t border-cyber-800 pt-16 pb-8 mt-20 relative overflow-hidden">
            {/* Background accents */}
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyber-primary/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-1">
                        <Link to="/" className="flex items-center space-x-2 mb-4 group">
                            <div className="space-y-4">
                                <div className="flex items-center space-x-2">
                                    <Shield className="w-6 h-6 text-cyber-accent" />
                                    <span className="text-xl font-bold text-white">
                                        Secure<span className="text-cyber-accent">Auth</span>
                                    </span>
                                </div>
                                <p className="text-gray-400 text-sm">
                                    Next-generation decentralized identity management system securing the digital future.
                                </p>
                            </div>
                        </Link>
                        <div className="flex space-x-4">
                            <SocialIcon Icon={Github} href="#" />
                            <SocialIcon Icon={Twitter} href="#" />
                            <SocialIcon Icon={Linkedin} href="#" />
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Platform</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <FooterLink to="/" text="Home" />
                            <FooterLink to="/dashboard" text="Dashboard" />
                            <FooterLink to="/reputation" text="Reputation Score" />
                            <FooterLink to="/explorer" text="Block Explorer" />
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Resources</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <FooterLink to="/docs" text="Documentation" />
                            <FooterLink to="/whitepaper" text="Whitepaper" />
                            <FooterLink to="/security" text="Security Audits" />
                            <FooterLink to="/privacy" text="Privacy Policy" />
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Status</h4>
                        <div className="flex items-center space-x-2 mb-4">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-primary"></span>
                            </span>
                            <span className="text-sm text-cyber-primary">Mainnet Operational</span>
                        </div>
                        <div className="text-xs text-gray-500 font-mono">
                            Block Height: #18,245,992<br />
                            TPS: 4,200
                        </div>
                    </div>
                </div>

                <div className="border-t border-cyber-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
                    <p>© 2026 ZeroTrust Identity. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <span>Terms of Service</span>
                        <span>Privacy Policy</span>
                        <span>Cookie Settings</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const SocialIcon = ({ Icon, href }) => (
    <a href={href} className="w-8 h-8 rounded-full bg-cyber-800 flex items-center justify-center text-gray-400 hover:bg-cyber-accent/20 hover:text-cyber-accent transition-all duration-300">
        <Icon className="w-4 h-4" />
    </a>
);

const FooterLink = ({ to, text }) => (
    <li>
        <Link to={to} className="hover:text-cyber-accent transition-colors duration-300 flex items-center">
            <span className="w-0 group-hover:w-2 h-0.5 bg-cyber-accent mr-0 group-hover:mr-2 transition-all duration-300"></span>
            {text}
        </Link>
    </li>
);

export default Footer;
