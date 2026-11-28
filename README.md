# VoiceBridge

**Your Voice, Your Bridge to the Digital World** — *Everyday Access*

VoiceBridge is a voice-first multilingual assistant supporting **Telugu (తెలుగు)**, **English**, and **Hindi (हिन्दी)** to help people understand digital documents, navigate unfamiliar screens, translate everyday speech, follow step-by-step checklists, and fill forms safely with explicit review before confirmation.

## Core Features

1. **Multilingual Voice Assistant**: Speak or type in Telugu, English, or Hindi and listen to clear responses.
2. **Live Translation**: Instant translation between Telugu, English, and Hindi with audio playback.
3. **Smart Document Reader**: Upload PDFs or photos (bills, letters, prescriptions) and ask questions grounded strictly in the document.
4. **Screen Guidance**: Upload a screenshot of a website or app to see step-by-step instructions on what to tap or enter.
5. **Smart Task Assistant**: Follow step-by-step everyday checklists or generate new guided plans.
6. **Smart Form Filling**: Fill supported form fields via voice, review every field, and confirm explicitly before completion.
7. **Saved Progress**: Automatically saves checklists, form drafts, recent translations, and document notes in browser storage so you can continue later.

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Live AI vs Demo Mode

- **Demo Mode**: If `GEMINI_API_KEY` is not set, VoiceBridge starts cleanly in Demo Mode with built-in sample documents, sample screens, phrase translations, and full local form/task saving.
- **Live AI Mode**: Set `GEMINI_API_KEY` in your environment (see `.env.example`) to enable live Gemini AI (`gemini-4-hydrogen`) for open-ended questions, arbitrary PDF/image reading, and custom screenshot inspection.

## Running with Docker Compose

```bash
# Optional: export GEMINI_API_KEY=your_key_here
docker compose up --build
```
