import { useState } from 'react';
import { ToggleLeft, ToggleRight, Database, Share2, Eye, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const ConsentManager = () => {
    const [permissions, setPermissions] = useState([
        { id: 1, label: 'Biometric Verification', desc: 'Allow AI to match facial features for login', enabled: true, icon: Eye },
        { id: 2, label: 'Reputation Sharing', desc: 'Share trust score with 3rd party dApps', enabled: false, icon: Share2 },
        { id: 3, label: 'Activity Logging', desc: ' store login history on private encrypted IPFS', enabled: true, icon: Database },
    ]);

    const togglePermission = (id) => {
        setPermissions(permissions.map(p =>
            p.id === id ? { ...p, enabled: !p.enabled } : p
        ));
    };

    return (
        <div className="bg-cyber-800 rounded-xl border border-cyber-600 overflow-hidden">
            <div className="p-4 border-b border-cyber-700 bg-cyber-900/50 flex items-center space-x-2">
                <Lock className="w-4 h-4 text-cyber-accent" />
                <h3 className="text-white font-medium">Privacy & Permissions</h3>
            </div>

            <div className="divide-y divide-cyber-700">
                {permissions.map((item) => (
                    <div key={item.id} className="p-4 flex items-start justify-between group hover:bg-cyber-700/30 transition-colors">
                        <div className="flex items-start space-x-3">
                            <div className={`p-2 rounded-lg ${item.enabled ? 'bg-cyber-accent/10 text-cyber-accent' : 'bg-gray-800 text-gray-500'}`}>
                                <item.icon className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className={`text-sm font-medium ${item.enabled ? 'text-white' : 'text-gray-400'}`}>
                                    {item.label}
                                </h4>
                                <p className="text-xs text-gray-500 mt-0.5 max-w-[200px]">{item.desc}</p>
                            </div>
                        </div>

                        <button
                            onClick={() => togglePermission(item.id)}
                            className="focus:outline-none transition-colors mt-1"
                        >
                            {item.enabled ? (
                                <ToggleRight className="w-10 h-10 text-cyber-primary" />
                            ) : (
                                <ToggleLeft className="w-10 h-10 text-gray-600" />
                            )}
                        </button>
                    </div>
                ))}
            </div>

            <div className="p-3 bg-cyber-950/30 text-center">
                <p className="text-[10px] text-gray-500">
                    Changes are signed by your wallet and stored on-chain.
                </p>
            </div>
        </div>
    );
};

export default ConsentManager;
