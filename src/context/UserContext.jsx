import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState({
        name: 'Alex Cipher',
        email: 'alex.cipher@secureauth.net', // Rebranded domain
        phone: '+1 (555) 019-2834',
        location: 'Cyber City, Neo Tokyo',
        bio: 'Security Architect specialized in zero-knowledge proofs and decentralized identity systems.',
        did: 'did:zk:0x71C...9A23', // Default DID
        reputation: 875,
        isVerified: true
    });

    const updateProfile = (updates) => {
        setUser(prev => ({ ...prev, ...updates }));
        // In a real app, this would also call api.user.update(updates)
    };

    return (
        <UserContext.Provider value={{ user, updateProfile }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
