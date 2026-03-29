# 🏆 ET AI Concierge Prototype

Welcome to the **ET AI Concierge** — an intelligent, agent-driven financial ecosystem prototype for The Economic Times. 

This application demonstrates how to transition users from passively reading financial news to actively engaging with an AI-powered financial partner that deeply understands their profile, risk tolerance, and goals.

---

## ✨ Key Features

### 1. 💬 Smart Profiling 
A frictionless onboarding experience powered by **Gemini 2.5 Flash**. Instead of filling out lengthy forms, users have a natural 3-minute conversation where the AI dynamically extracts key profile data (Role, Interests, Goals, Experience Level) to build a live, personalized profile.

### 2. 🤖 Agentic Financial Navigator
A sophisticated chat interface where the AI does more than just answer questions—it takes action. Using **Gemini Tool Calling (Function Declarations)**, the AI can autonomously trigger UI elements. 
* *Example:* If you ask to calculate an EMI or plan an SIP, the AI will contextually understand and open the correct calculator modal for you seamlessly.

### 3. 📊 Personalized Dashboard
A Bloomberg-style terminal view tailored entirely to the user. It aggregates:
*   Live index tickers (NIFTY, SENSEX)
*   A personalized portfolio overview with real-time P&L calculations
*   Agent-generated risk assessments and actionable portfolio insights
*   A custom live global news feed aligned with the user's holdings

### 4. 🏪 Services Marketplace
A cross-selling engine that intelligently matches ET partner services (Credit Cards, Loans, Insurance, Wealth Management) to the user's extracted profile. Each service displays a dynamically calculated "AI Match Score" (e.g., 94% Match) explaining exactly why it fits their current financial trajectory.

---

## 🛠 Tech Stack

*   **Frontend Framework:** React 19 + TypeScript + Vite
*   **Routing:** React Router DOM
*   **Styling:** Tailwind CSS (v4) + custom styling (Dark Mode glassmorphism)
*   **AI Integration:** `@google/genai` (Official Gemini SDK)
*   **Models Used:** `gemini-2.5-flash` for high-speed conversational profiling and agentic tool calling.
*   **Icons & Animation:** `lucide-react` & `motion/react`
*   **Markdown Parsing:** `react-markdown`

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have Node.js (v18+) installed.

### 2. Installation
Clone the repository and install the dependencies:
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory (you can copy `.env.example`).
Add your Gemini API Key:
```env
GEMINI_API_KEY="your_actual_api_key_here"
```
*(Get an API key from [Google AI Studio](https://aistudio.google.com/))*

### 4. Running the Development Server
Start the Vite development server:
```bash
npm run dev
```
The app will typically be available at `http://localhost:3000` (or `http://localhost:5173` if the port is busy).

---

## 📁 Project Structure

```
src/
├── components/
│   └── Layout.tsx              # Main application shell & navigation sidebar
├── context/
│   └── ProfileContext.tsx      # Global state for the user's live profile
├── pages/
│   ├── Welcome.tsx             # Animated splash/hero screen
│   ├── SmartProfiling.tsx      # Profile extraction conversation system
│   ├── Dashboard.tsx           # Portfolio analytics & live terminal feed
│   ├── FinancialNavigator.tsx  # Agentic chat with tool-calling capabilities 
│   └── Marketplace.tsx         # AI-matched curated financial services
├── lib/
│   └── utils.tsx               # Utility functions (Tailwind merging, etc.)
├── App.tsx                     # React Router setup
├── main.tsx                    # React DOM renderer
└── index.css                   # Global styles & Tailwind directives
```

---

## 💡 Note for Hackathon/Prototype Presentations

This is designed as a high-fidelity prototype. To deliver a compelling demo:
1. **Highlight the Onboarding:** Show how much better conversational profiling is compared to traditional web forms.
2. **Showcase Agentic Action:** In the *Financial Navigator*, explicitly ask the AI to calculate an investment return. Watch it autonomously open the UI calculator. This perfectly demonstrates the shift from "Chatbot" to "AI Agent".
3. **Emphasize Context:** Show how the data gathered in *Smart Profiling* directly influences the insights on the *Dashboard* and the scores in the *Marketplace*.

Built with ❤️ using Gemini.
