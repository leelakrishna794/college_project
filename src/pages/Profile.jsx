import { useState, useEffect } from 'react';
import { User, Mail, Smartphone, MapPin, Edit2, Shield, Wallet } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { motion } from 'framer-motion';

const Profile = () => {
    const { user, updateProfile } = useUser();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState(user);

    // Sync form data with user context when not editing
    useEffect(() => {
        if (!isEditing) {
            setFormData(user);
        }
    }, [user, isEditing]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        updateProfile(formData);
        setIsEditing(false);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">My Profile</h1>
                    <p className="text-gray-400">Manage your decentralized identity metadata.</p>
                </div>
                <button
                    onClick={isEditing ? handleSave : () => setIsEditing(true)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${isEditing ? 'bg-cyber-accent text-cyber-900 border border-cyber-accent' : 'bg-transparent text-cyber-accent border border-cyber-accent hover:bg-cyber-accent/10'}`}
                >
                    <Edit2 className="w-4 h-4" />
                    <span>{isEditing ? 'Save Changes' : 'Edit Profile'}</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Sidebar Info */}
                <div className="space-y-6">
                    {/* Avatar Card */}
                    <div className="bg-cyber-800 border border-cyber-600 rounded-xl p-6 text-center">
                        <div className="w-32 h-32 mx-auto bg-gradient-to-b from-cyber-primary to-cyber-900 rounded-full p-1 mb-4 relative">
                            <div className="w-full h-full bg-cyber-900 rounded-full overflow-hidden flex items-center justify-center">
                                <User className="w-16 h-16 text-cyber-primary" />
                            </div>
                            <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-cyber-800"></div>
                        </div>
                        <h2 className="text-xl font-bold text-white mb-1">{user.name}</h2>
                        <div className="inline-flex items-center space-x-1 bg-cyber-primary/10 px-2 py-0.5 rounded text-cyber-primary text-xs font-mono mb-4">
                            <Shield className="w-3 h-3" />
                            <span>Level 4 Access</span>
                        </div>

                        <div className="border-t border-cyber-700 pt-4 text-left">
                            <p className="text-gray-500 text-xs uppercase mb-2">Connected Wallet</p>
                            <div className="flex items-center space-x-2 text-gray-300 font-mono text-xs bg-cyber-900 p-2 rounded truncate">
                                <Wallet className="w-3 h-3 shrink-0" />
                                <span className="truncate">0x71C...9A23</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Form */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-cyber-800/50 border border-cyber-600 rounded-xl p-8">
                        <h3 className="text-lg font-bold text-white mb-6 flex items-center">
                            <span className="w-1 h-6 bg-cyber-accent mr-3 rounded-full"></span>
                            Personal Information
                        </h3>

                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <InputField
                                    label="Full Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    icon={User}
                                />
                                <InputField
                                    label="Email Address"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    icon={Mail}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <InputField
                                    label="Phone Number"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    icon={Smartphone}
                                />
                                <InputField
                                    label="Location"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    icon={MapPin}
                                />
                            </div>

                            <div className="mt-4">
                                <label className="block text-gray-400 text-sm mb-2">Bio</label>
                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    rows="4"
                                    className={`w-full bg-cyber-900/50 border ${isEditing ? 'border-cyber-primary focus:border-cyber-accent' : 'border-cyber-700'} rounded-lg p-3 text-white text-sm focus:outline-none transition-colors resize-none`}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const InputField = ({ label, name, value, onChange, disabled, icon: Icon }) => (
    <div>
        <label className="block text-gray-400 text-sm mb-2">{label}</label>
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Icon className="h-4 w-4 text-gray-500" />
            </div>
            <input
                type="text"
                name={name}
                value={value}
                onChange={onChange}
                disabled={disabled}
                className={`w-full bg-cyber-900/50 border ${disabled ? 'border-cyber-700 text-gray-400' : 'border-cyber-primary text-white focus:border-cyber-accent'} rounded-lg pl-10 p-2.5 text-sm focus:outline-none transition-colors`}
            />
        </div>
    </div>
);

export default Profile;
