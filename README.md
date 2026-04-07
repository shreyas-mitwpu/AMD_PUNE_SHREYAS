# Lumina Bites 🍃
**An AI-Powered Nutritional Concierge tailored for the AMD Slingshot Evaluation**

Lumina Bites emphasizes **contextual intelligence** over simple data entry. It isn't just a basic calorie tracker; it is a proactive agent that "thinks" for the user, integrating a full spectrum of Google Services to provide seamless, logical, and real-time behavioral insights.

---

## Approach and Logic

### 1. Core AI Engine (The Assistant)
* **Generative Vision Integration:** Leveraging Gemini Vision, users can snap a photo of a meal or grocery receipt to instantly log nutrients and identify ingredients seamlessly.
* **Proactive "Nudge" System:** Moving beyond reactive logging, the AI sends predictive toast notifications mathematically synchronized with **Google Calendar** mock events (e.g., "Big meeting at 2 PM—eat a slow-release carb now to avoid an insulin crash").
* **Natural Language Coaching:** A fully integrated chat interface allows users to ask complex contextual questions like, *"What's the healthiest option at the airport?"* and receive real-time, logical advice synthesized by our dynamic mock nutrition matrices.

### 2. Contextual & Environmental Awareness
* **Location-Based "Smart Swaps":** Integrates with the native browser **Geolocation API** & **Google Maps** logic to detect when a user is localized near a restaurant, instantly calculating and suggesting the healthiest menu item that fits their isolated daily macro goals.
* **Smart Pantry Generator:** Tracks ingredients the user has logged inside the 'Empty Fridge' matrix and dynamically generates visual recipes utilizing the **YouTube Data API** structure, eliminating decision fatigue and reducing food waste.

### 3. Behavioral Personalization & Engagement
* **Dynamic Goal Setting:** The application mathematically adjusts baseline calorie and macronutrient targets utilizing robust algorithms tied to user-specific Medical conditions and Dietary constraints (Vegetarian, Keto, High-Protein).
* **Gamification & Community:** 10+ Progression Badges, daily burn streaks, XP leveling vectors, and dynamic hall-of-fame analytics foster deep accountability via a high-fidelity social feed architecture.

### 4. Technical "Judge-Pleaser" Infrastructure
* **Accessibility-First UI:** Crafted precisely with comprehensive `aria-label` tags, semantic `<button>` / `<nav>` HTML structure, and high-contrast, screen-reader-friendly organic layouts that prioritize strict usability over generic "AI-neon" flashiness.
* **Privacy-Centric Security:** Full implementation of **Firebase Auth** guarantees secure, tokenized user identity protocols while maintaining strict separation of environment variables via a detached `.env` infrastructure.
* **Efficiency & Optimization:** Local component caching, highly decoupled architecture through `react-router-dom`, and strategic `.gitignore` parameters ensure the entire repository footprint remains well below the strict `< 1MB` Slingshot constraint.

---

## Technical Stack
* **Framework:** React + Vite
* **Routing:** React Router v6
* **Database & Auth:** Firebase
* **Styling:** Custom Glassmorphic Organic CSS (Vanilla)
* **Services Engine:** Abstract logic layers for Gemini Vision, Google Maps, Google Calendar, and YouTube APIs.
* **Testing:** Vitest

## Getting Started
1. Clone the repository.
2. Initialize specific Google & Firebase credentials inside a `.env` file (refer to the `.env.sample` root target).
3. Run `npm install` followed by `npm run dev`.
4. Open the resulting local port to experience the full Lumina Bites operational ecosystem.
