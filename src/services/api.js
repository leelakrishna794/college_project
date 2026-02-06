// Simulate API calls to a backend server
// If VITE_API_URL is set, these could be switched to real fetch calls

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
    auth: {
        login: async (walletAddress, signature) => {
            await delay(1000);
            return {
                token: "jwt_mock_token_123",
                user: {
                    id: "usr_1",
                    name: "Alex Cipher",
                    did: `did:zk:${walletAddress}`
                }
            };
        },

        register: async (userData) => {
            await delay(1500);
            return { success: true, message: "Identity created" };
        }
    },

    user: {
        getProfile: async () => {
            await delay(500);
            return {
                did: "did:zk:0x71...9A23",
                reputation: 875,
                history: []
            };
        },

        updatePermissions: async (permissions) => {
            await delay(800);
            console.log("Permissions updated:", permissions);
            return { success: true };
        }
    }
};
