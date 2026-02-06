# SecureAuth: AI-Powered Decentralized Identity System

## 🛡️ Project Overview
**SecureAuth** is a state-of-the-art **Decentralized Identity & Access Management System** designed with a "Zero-Trust" architecture. It combines blockchain technology with advanced multimodal biometrics to ensure that only verified users can access sensitive data.

The application features a premium, cyberpunk-inspired UI ("Deep Slate & Electric Blue") and provides a seamless, secure user experience for managing digital identities.

## 🚀 Key Features

### 🔐 Advanced Multi-Factor Authentication (MFA)
A rigorous 4-step login and registration process guarantees high security:
1.  **Wallet Connection**: Uses Web3 technology (simulated MetaMask) to verify ownership of a digital wallet.
2.  **Face Capture**: Real-time facial recognition using the device's camera.
3.  **Voice Verification**: Analyzes a unique sonic voice signature.
4.  **Master Key**: A final password-based decryption step.

### 🆔 Decentralized Identity (DID) Management
-   **DID Cards**: Visual representation of your digital identity with a unique DID string (e.g., `did:eth:0x...`).
-   **QR Code Sharing**: Easily share your DID via a toggleable QR code overlay.
-   **Reputation System**: Tracks your "Identity Score" based on verified credentials and activity history.

### 👤 User-Centric Dashboard & Profile
-   **Live Dashboard**: View your current Trust Score, Verification Status, and Recent Activity at a glance.
-   **Global Profile Sync**: Updates made in the Profile page (Name, Bio, etc.) are instantly reflected across the entire application using React Context.
-   **Activity Log**: A detailed audit trail of all security events (logins, updates, checks).

### ⚙️ Comprehensive Settings
-   **Security Controls**: Toggle biometric requirements and 2FA.
-   **Appearance**: Customize UI density and animations.
-   **Danger Zone**: Options for identity revocation (simulated).

## 🛠️ Technology Stack
-   **Frontend Framework**: React 18
-   **Build Tool**: Vite
-   **Styling**: Tailwind CSS (Custom Configuration)
-   **Animations**: Framer Motion
-   **Icons**: Lucide React
-   **Biometrics**: `react-webcam` (Face), Custom Canvas Animations (Voice)
-   **Routing**: React Router DOM

## 📦 Installation & Setup

### Prerequisites
-   Node.js (v16 or higher)
-   npm (v8 or higher)

### 1. Clone & Install
```bash
# Navigate to the project directory
cd "college project"

# Install dependencies
npm install
```

### 2. Environment Configuration
Create a `.env` file in the root directory to configure the API endpoint:
```env
VITE_API_URL=http://localhost:3000/api
```

### 3. Run Locally
```bash
npm run dev
```
The application will launch at `http://localhost:5173`.

## 📖 Usage Guide

### Registration Flow
1.  Navigate to `/register`.
2.  **Step 1**: Click "Connect Wallet".
3.  **Step 2**: Allow camera access and capture your face.
4.  **Step 3**: Record a short voice sample "My voice is my request".
5.  **Step 4**: Set a comprehensive Master Key (password).
6.  **Finish**: You will be redirected to the Dashboard.

### Login Flow
1.  Navigate to `/login`.
2.  Authenticate using the same 4-step process to decrypt your identity.

### Managing Profile
1.  Click the **Profile** link in the Navbar.
2.  Edit your details (Name, Email, Location).
3.  Click "Save Changes".
4.  Go to the **Dashboard** to see your updated information reflected immediately.
