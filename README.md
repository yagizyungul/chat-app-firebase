# 🚀 ChatFlow - Real-Time Chat Application

<div align="center">

![ChatFlow Banner](https://img.shields.io/badge/ChatFlow-Real--Time%20Messaging-6366f1?style=for-the-badge&logo=firebase&logoColor=white)

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-12.8.0-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1.18-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12.27.0-FF0055?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Vite](https://img.shields.io/badge/Vite-7.2.5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)

**A modern, professional real-time chat application built with React and Firebase**

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Tech Stack](#-tech-stack) • [Project Structure](#-project-structure)

</div>

---

## ✨ Features

### 🔐 Authentication
- **Google Sign-in** - Secure authentication with Firebase Auth
- **Persistent Sessions** - Stay logged in across browser sessions
- **Protected Routes** - Automatic redirect based on auth state

### 💬 Real-Time Messaging
- **Instant Message Delivery** - Messages sync in real-time via Firebase Realtime Database
- **Message History** - Full conversation history preserved per room
- **User Avatars** - Profile pictures from Google accounts
- **Timestamps** - See when each message was sent

### 🏠 Chat Rooms
- **Create Rooms** - Start new chat rooms with custom names
- **Room List** - Browse and switch between rooms easily
- **Room Persistence** - All rooms stored in Firebase

### ⌨️ Typing Indicator
- **Live Typing Status** - See when others are typing in real-time
- **Multi-user Support** - Shows multiple users typing simultaneously
- **Auto-clear** - Typing indicator disappears when user stops typing

### 📜 Scroll to Bottom
- **Smart Detection** - Button appears when scrolled up
- **Smooth Animation** - Animated scroll to latest messages
- **New Message Awareness** - Never miss new messages

### 🎨 Premium UI/UX
- **Glassmorphism Design** - Modern frosted glass effects
- **Animated Gradients** - Dynamic background animations
- **Framer Motion** - Smooth page and message transitions
- **Responsive Layout** - Works on desktop and mobile
- **Dark Theme** - Easy on the eyes

---

## 🖼️ Demo

### Landing Page
Modern hero section with animated gradient background and feature cards.

### Chat Dashboard
Glassmorphism sidebar with room management and real-time messaging area.

---

## 🛠️ Installation

### Prerequisites
- **Node.js** 18+ 
- **npm** or **yarn**
- **Firebase Project** with Authentication and Realtime Database enabled

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/chat-app-firebase.git
cd chat-app-firebase
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Firebase

Create a `.env` file in the root directory with your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
VITE_FIREBASE_DATABASE_URL=https://your_project.firebasedatabase.app
```

### 4. Firebase Console Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. **Enable Google Authentication:**
   - Navigate to Authentication → Sign-in method
   - Enable Google provider
   - Add support email

3. **Set up Realtime Database:**
   - Navigate to Realtime Database → Create Database
   - Start in test mode or configure rules:

```json
{
  "rules": {
    "rooms": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "messages": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "typing": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
```

### 5. Start Development Server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🧱 Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI Framework |
| **Vite** | Build Tool & Dev Server |
| **Firebase Auth** | Google Authentication |
| **Firebase Realtime Database** | Real-time Data Sync |
| **Tailwind CSS v4** | Styling & Design System |
| **Framer Motion** | Animations & Transitions |
| **Lucide React** | Icon Library |

---

## 📁 Project Structure

```
chat-app-firebase/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── CreateRoomModal.jsx   # New room creation modal
│   │   ├── Message.jsx           # Individual message bubble
│   │   ├── MessageArea.jsx       # Messages container & input
│   │   ├── Sidebar.jsx           # Room list & user profile
│   │   └── TypingIndicator.jsx   # Animated typing dots
│   ├── context/
│   │   └── AuthContext.jsx       # Authentication state
│   ├── hooks/
│   │   └── useTypingIndicator.js # Typing status hook
│   ├── pages/
│   │   ├── ChatDashboard.jsx     # Main chat interface
│   │   └── LandingPage.jsx       # Sign-in page
│   ├── App.jsx                   # Root component
│   ├── firebase.js               # Firebase configuration
│   ├── index.css                 # Global styles & theme
│   └── main.jsx                  # Entry point
├── .env                          # Environment variables
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🗄️ Database Structure

```
Firebase Realtime Database
├── rooms/
│   └── {roomId}/
│       ├── name: string
│       ├── createdBy: string (userId)
│       ├── createdByName: string
│       └── createdAt: number (timestamp)
├── messages/
│   └── {roomId}/
│       └── {messageId}/
│           ├── text: string
│           ├── userId: string
│           ├── userName: string
│           ├── userPhoto: string (URL)
│           └── timestamp: number
└── typing/
    └── {roomId}/
        └── {userId}/
            ├── name: string
            └── timestamp: number
```

---

## 🚀 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🎨 Customization

### Theme Colors
Edit `src/index.css` to customize the color palette:

```css
@theme {
  --color-primary-500: #6366f1;  /* Main brand color */
  --color-accent-purple: #a855f7; /* Accent color */
  --color-dark-bg: #0f0f1a;      /* Background */
}
```

### Glassmorphism Effects
Adjust the glass card styles in `src/index.css`:

```css
.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- [Firebase](https://firebase.google.com/) for backend services
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Framer Motion](https://www.framer.com/motion/) for animations
- [Lucide](https://lucide.dev/) for icons

---

<div align="center">

**Built with ❤️ using React & Firebase**

</div>
