# PrenatalPal

PrenatalPal is a React Native (Expo) application designed to support expectant mothers with personalized insights, nutrition tracking, calendar reminders, and an AI-powered assistant. The app uses Supabase for authentication and data storage, and Groq AI for safe, responsible medical Q&A with disclaimers.

---

## ✨ Features

### 🔐 User Authentication
- Secure signup & login using Supabase Auth  
- Persistent sessions  
- Logout functionality  

### 👤 Profile Management
- Update name, pregnancy month, and profile photo  
- Data synced with Supabase  

### 🗓️ Calendar & Tracking
- Add, edit, and delete personal events  
- Month-based pregnancy progress  

### 🥗 Nutrition Tips
- Monthly nutrition recommendations  
- Save and manage personal nutrition entries  

### 🤖 AI Chat Assistant
- Powered by Groq LLM  
- Provides medically responsible responses with disclaimers  
- Supports follow-up questions  

### 🚀 Splash Screen
- Custom branded splash screen for smooth loading  

### 🔒 Secure Key Handling
- Environment variables stored in `.env.local`  
- `.env.local` is excluded from Git  
- No sensitive Supabase service keys exposed  

---

## 🛠️ Technologies Used

- React Native (Expo)  
- Supabase (Database & Auth)  
- Groq AI API  
- Context API  
- JavaScript / TypeScript  

---

## 📦 Installation & Setup

### 1. Clone the repository

git clone <your-repo-url>
cd prenatalpal
## 📦 Installation & Setup

### 2. Install dependencies

npm install

## 3. Create and configure environment variables

### Create a file named .env.local in the project root:

- EXPO_PUBLIC_GROQ_API_KEY=your_groq_api_key
- EXPO_PUBLIC_SUPABASE_URL
- EXPO_PUBLIC_SUPABASE_ANON_KEY=

### 4. Start the Expo development server
npx expo start


