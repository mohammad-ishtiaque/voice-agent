# 🧪 Testing Guide for AI Voice Agent

There are 3 ways to test your new Booking Agent.

---

## Method 1: The "Talk" Button (Fastest & Free)
*Best for testing logic without spending money on phone numbers.*

1.  Go to **[Vapi Dashboard](https://dashboard.vapi.ai)** -> **Assistants**.
2.  Select your Assistant.
3.  Ensure your **Server URL** is set to your Ngrok URL (e.g., `https://.../api/vapi/webhook`).
4.  Click the **Microphone Icon 🎤** (Talk button) at the top of the page.
5.  **Speak**: "Hi, I'd like to book an appointment for tomorrow at 2 PM."
6.  **Verify**:
    *   The Agent should check availability.
    *   The Agent should say "Yes, that's available..."
    *   Check your **Local Dashboard** (`http://localhost:3000`) to see the booking appear or check your terminal specific logs.

---

## Method 2: Inbound Call (Real Phone Test)
*Best for the client demo. Requires a phone number.*

1.  **Buy a Number**:
    *   Go to Vapi Dashboard -> **Phone Numbers**.
    *   Buy a number (starts at ~$2/month).
2.  **Assign Assistant**:
    *   Click on the new number.
    *   Under "Assistant", select the Booking Agent you created.
3.  **Call It**:
    *   Pick up your physical phone and dial that number.
    *   Talk to it like a real customer.

---

## Method 3: Outbound Call (The Agent Calls YOU)
*Test if the agent can call a lead.*

1.  Go to Vapi Dashboard -> **Phone Numbers**.
2.  Select your number.
3.  Look for a button or tab that says **"Make a Call"** (or use the API).
4.  **Enter Details**:
    *   **Customer Number**: Your personal cell phone number.
    *   **Assistant**: Select your Booking Agent.
5.  **Trigger**: Click "Call".
6.  Your phone will ring. Answer it, and the Agent should start speaking (e.g., "Hello, this is the Clinic, I'm calling to...").

---

## 🐞 Troubleshooting

**"The Agent isn't booking!"**
-   **Check Terminal**: Look at your VS Code terminal. Do you see `Received Vapi Webhook`?
-   **Check Vapi Logs**: In Vapi Dashboard, go to "Call Logs". Click on a call to see the "Function Call" errors.
-   **Ngrok Expired**: Free Ngrok URLs change every time you restart. Did you update the URL in Vapi?

**"The Agent is silent."**
-   Check if you added your **OpenAI Key** in Vapi -> Provider Keys.
-   Check if you selected a **Voice** (e.g., ElevenLabs).
