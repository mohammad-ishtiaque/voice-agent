const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

// CONFIGURATION
// 1. Your Phone Number (Format: +1...)
const YOUR_PHONE_NUMBER = ''; 

// 2. Vapi Phone Number ID (From Vapi Dashboard -> Phone Numbers)
const VAPI_PHONE_NUMBER_ID = ''; 

// 3. Assistant ID (From Vapi Dashboard -> Assistants)
const ASSISTANT_ID = ''; 

// 4. Vapi Private API Key (From Vapi Dashboard -> API Keys)
const VAPI_API_KEY = ''; 

async function makeCall() {
    if (!YOUR_PHONE_NUMBER || !VAPI_PHONE_NUMBER_ID || !ASSISTANT_ID || !VAPI_API_KEY) {
        console.error("❌ ERROR: Please fill in all the configuration fields at the top of the script.");
        return;
    }

    try {
        console.log("📞 Initiating call to", YOUR_PHONE_NUMBER, "...");
        const response = await axios.post(
            'https://api.vapi.ai/call',
            {
                customer: {
                    number: YOUR_PHONE_NUMBER,
                },
                phoneNumberId: VAPI_PHONE_NUMBER_ID,
                assistantId: ASSISTANT_ID,
            },
            {
                headers: {
                    'Authorization': `Bearer ${VAPI_API_KEY}`,
                    'Content-Type': 'application/json',
                },
            }
        );

        console.log("✅ Call Initiated!");
        console.log("Call ID:", response.data.id);
    } catch (error) {
        console.error("❌ Failed to initiate call:");
        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", error.response.data);
        } else {
            console.error(error.message);
        }
    }
}

makeCall();
