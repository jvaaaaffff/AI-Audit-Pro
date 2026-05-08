<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/4cb018e5-1a77-4fa4-8947-852da648363a

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. No external LLM API key is required. The app uses local generation
   for summaries and does not send emails by default. If you enable
   optional integrations, document them in a private `.env.local`.
3. Run the app:
   `npm run dev`
