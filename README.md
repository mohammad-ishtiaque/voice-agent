# 🎙️ AI Voice Booking Agent

A robust, real-time AI Voice Agent backend capable of handling bookings for salons, clinics, and hotels.
Built with **Node.js**, **MongoDB**, **Vapi.ai**, and **OpenAI**.

## 🏗️ System Architecture

The system consists of 4 key components working in a real-time loop:

1.  **Vapi.ai**: Handles the voice layer (Speech-to-Text & Text-to-Speech).
2.  **OpenAI**: The "Brain" that decides when to check availability or book a slot.
3.  **Node.js Backend**: The "Source of Truth" that manages the schedule.
4.  **MongoDB**: Stores confirmed bookings and service details.

### Data Flow
1.  User speaks -> Vapi Transcribes -> OpenAI analyzes.
2.  OpenAI requests a **Tool Call** (e.g., `checkAvailability`).
3.  Vapi sends a `POST` webhook to this server.
4.  Server checks MongoDB and returns "Available" or "Booked".
5.  Vapi relays the answer to the user via voice.

---

## 🚀 Getting Started

### Prerequisites
-   [Node.js](https://nodejs.org/) (v16+)
-   [MongoDB](https://www.mongodb.com/) (Local or Atlas)
-   [Ngrok](https://ngrok.com/) (For local tunneling)
-   [Vapi.ai](https://vapi.ai) Account
-   [OpenAI](https://openai.com) API Key

### Installation

1.  **Clone & Install**
    ```bash
    git clone <repository_url>
    cd voice-agent
    npm install
    ```

2.  **Configuration**
    Create a `.env` file in the root:
    ```env
    PORT=3000
    MONGODB_URI=mongodb://localhost:27017/voice_booking_agent
    ```

3.  **Seed Database**
    Populate the database with a default service ("General Consultation"):
    ```bash
    node seed.js
    ```

4.  **Start Server**
    ```bash
    npm start
    # Server running on port 3000
    ```

---

## 🔗 Connecting to Vapi.ai

To let the AI voice bot talk to your local computer, use Ngrok:

1.  **Expose Localhost**
    ```bash
    ngrok http 3000
    ```
2.  **Copy the HTTPS URL** (e.g., `https://a1b2-c3d4.ngrok-free.app`)

3.  **Vapi Dashboard Setup**
    -   Go to **Assistants** -> Select Assistant.
    -   **Server URL**: Paste `[YOUR_NGROK_URL]/api/vapi/webhook`.
    -   **Tools/Functions**: Copy the JSON content from `vapi_tools.json` in this project and paste it into the Vapi Tools section.

---

## 🛠️ API Endpoints

### Vapi Webhooks
-   `POST /api/vapi/webhook`: Handles tool calls from the AI (`checkAvailability`, `createBooking`).

### Dashboard Integration
-   `GET /api/bookings`: Returns a list of all confirmed bookings (JSON).
-   `GET /`: Serves a visual dashboard to see bookings appear in real-time.

---

## 🧪 Testing

1.  Start the server.
2.  Open `http://localhost:3000` in your browser to see the dashboard.
3.  Call your Vapi assistant.
4.  Say: *"I want to book an appointment for tomorrow at 10 AM."*
5.  Watch the booking appear on your dashboard!
