# Lumina Bites - Context-Aware Nutritional Concierge

## Vertical Chosen
**Smart Nutrition & Behavioral Health**

## The "Why"
Most health and nutrition apps fail because they introduce too much friction. Users are forced to manually enter their food, select portion sizes, and search through unoptimized databases. **Lumina Bites** changes the paradigm by acting as a proactive *context-aware AI agent*. The app utilizes multimodal inputs and environmental/behavioral context to automate tracking and decision-making, minimizing user effort and maximizing consistency.

## Architecture Diagram
Our application implements a lightweight React frontend layered over Google's advanced API ecosystem.

1. **Input:** User snaps a photo of their meal or browses near a restaurant.
2. **Processing (Gemini 1.5 Flash):** AI visually identifies food, estimates portions, and generates a structured JSON health score.
3. **Context Layer:** Google Maps API identifies nearby healthy alternatives; Google Calendar syncs meal timing with lifestyle blocks.
4. **Resolution:** The UI presents frictionless, tailored recommendations (e.g., "Smart Swap" push suggestions and direct recipe tutorials via YouTube).

## Google Services Used
- **Gemini API:** Multimodal image-to-text recognition and dynamic habit coaching reasoning.
- **Google Maps API:** "Smart Swap" logic powered by the Places API to find nearby healthy restaurant options.
- **Google Calendar API:** Lifestyle synchronization to suggest meals around the user’s schedule.
- **YouTube Data API:** Automated generation of quick, "Empty Fridge" recipe tutorials.
- **Firebase Auth:** Secure, frictionless user identity and data persistence.

## Assumptions
- Assumes the user grants location permissions for the "Smart Swap" proactive suggestions to function correctly.
- Assumes the user authenticates with an active Google account to enable Google Calendar synchronization.

## Security & Scalability
Secrets and API Keys are completely decoupled from the codebase using a localized `.env` paradigm. Test coverage ensures deterministic API behavior and accessibility is enforced with strict `aria-label` implementations to comply with the highest structural standards.
