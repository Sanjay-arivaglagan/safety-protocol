# SOS SMS Sender

Simple website that sends an SOS SMS using Twilio when you click "Send SOS".

Setup

1. Copy `.env.example` to `.env` and fill in `TWILIO_AUTH_TOKEN` (and other values if needed).

2. Install dependencies and start:

```powershell
npm install
npm start
```

3. Open http://localhost:3000 and click **Send SOS**. Optionally enter a recipient number.

Notes
- The server reads Twilio credentials from environment variables.
- Keep your `TWILIO_AUTH_TOKEN` secret. Do not commit `.env` to source control.
