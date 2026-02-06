import { useState } from 'react';
import { Shield, Bell, Moon, Smartphone, Lock, LogOut } from 'lucide-react';

const Settings = () => {
    const [notifications, setNotifications] = useState(true);
    const [biometrics, setBiometrics] = useState(true);
    const [darkMode, setDarkMode] = useState(true);

    return (
        <div className="max-w-4xl mx-auto py-8">
            <h1 className="text-3xl font-bold text-white mb-2">System Settings</h1>
            <p className="text-gray-400 mb-8">Configure your identity management preferences and security protocols.</p>

            <div className="space-y-6">
                {/* Security Section */}
                <section className="bg-cyber-800/50 border border-cyber-600 rounded-xl p-6">
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                        <Shield className="w-5 h-5 mr-2 text-cyber-accent" />
                        Security Configuration
                    </h2>
                    <div className="space-y-4">
                        <Toggle
                            label="Biometric Authentication"
                            desc="Require Face/Voice verify for all transactions"
                            enabled={biometrics}
                            onChange={() => setBiometrics(!biometrics)}
                            icon={Smartphone}
                        />
                        <div className="flex items-center justify-between p-4 bg-cyber-900/50 rounded-lg border border-cyber-700">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-cyber-800 rounded-lg text-cyber-primary">
                                    <Lock className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-white font-medium">Master Password</h3>
                                    <p className="text-gray-400 text-xs">Last changed: 30 days ago</p>
                                </div>
                            </div>
                            <button className="text-sm bg-cyber-700 hover:bg-cyber-600 text-white px-3 py-1.5 rounded transition-colors">
                                Change
                            </button>
                        </div>
                    </div>
                </section>

                {/* Notifications */}
                <section className="bg-cyber-800/50 border border-cyber-600 rounded-xl p-6">
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                        <Bell className="w-5 h-5 mr-2 text-cyber-accent" />
                        Notifications
                    </h2>
                    <Toggle
                        label="Push Notifications"
                        desc="Receive alerts for login attempts and DID updates"
                        enabled={notifications}
                        onChange={() => setNotifications(!notifications)}
                        icon={Bell}
                    />
                </section>

                {/* Appearance */}
                <section className="bg-cyber-800/50 border border-cyber-600 rounded-xl p-6">
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                        <Moon className="w-5 h-5 mr-2 text-cyber-accent" />
                        Appearance
                    </h2>
                    <Toggle
                        label="Cyberpunk Mode"
                        desc="Enable high-contrast neon theme"
                        enabled={darkMode}
                        onChange={() => setDarkMode(!darkMode)}
                        icon={Moon}
                    />
                </section>

                {/* Danger Zone */}
                <section className="bg-red-900/10 border border-red-900/50 rounded-xl p-6">
                    <h2 className="text-xl font-bold text-red-500 mb-4">Danger Zone</h2>
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-white font-medium">Revoke Identity</h3>
                            <p className="text-gray-400 text-xs">Permanently delete your DID and all associated data.</p>
                        </div>
                        <button className="text-sm bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition-colors flex items-center">
                            <LogOut className="w-4 h-4 mr-2" />
                            Revoke Access
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
};

const Toggle = ({ label, desc, enabled, onChange, icon: Icon }) => (
    <div className="flex items-center justify-between p-4 bg-cyber-900/50 rounded-lg border border-cyber-700">
        <div className="flex items-center space-x-3">
            <div className="p-2 bg-cyber-800 rounded-lg text-cyber-primary">
                <Icon className="w-5 h-5" />
            </div>
            <div>
                <h3 className="text-white font-medium">{label}</h3>
                <p className="text-gray-400 text-xs">{desc}</p>
            </div>
        </div>
        <button
            onClick={onChange}
            className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${enabled ? 'bg-cyber-accent' : 'bg-gray-700'}`}
        >
            <div className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ease-in-out ${enabled ? 'translate-x-6' : 'translate-x-0'}`} />
        </button>
    </div>
);

export default Settings;
