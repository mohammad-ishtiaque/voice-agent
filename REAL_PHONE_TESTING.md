# 📞 Real Phone Testing Guide

This guide explains how to test the system with your physical phone.

## 1. Outbound Call (Agent Calls YOU)

### Prerequisites
1.  **Vapi Phone Number**: You must "Buy" or "Import" a number in Vapi Dashboard -> **Phone Numbers** (Cost ~$2).
2.  **API Key**: Vapi Dashboard -> **API Keys**.
3.  **Assistant ID**: Vapi Dashboard -> **Assistants** -> Click the "Copy ID" icon.

### Steps
1.  Open the file `trigger_call.js` in VS Code.
2.  Fill in the 4 blanks at the top:
    *   `YOUR_PHONE_NUMBER`: Your cell phone (e.g., `+19175550123`).
    *   `VAPI_PHONE_NUMBER_ID`: The ID of the number you bought in Vapi.
    *   `ASSISTANT_ID`: The ID of your "Riley" assistant.
    *   `VAPI_API_KEY`: Your Private API Key.
3.  Run the script in your terminal:
    ```bash
    node trigger_call.js
    ```
4.  Your phone should ring! 🏁

---

## 2. Inbound Call (You Call the Agent)

### Prerequisites
1.  **Vapi Phone Number**: Same as above.

### Steps
1.  Go to **Vapi Dashboard** -> **Phone Numbers**.
2.  Click on your purchased number to edit it.
3.  **Assistant**: Select "Riley" (or whatever you named your assistant) from the dropdown.
4.  **Save**.
5.  Pick up your cell phone and dial that Vapi number.
6.  Riley should answer: *"Thank you for calling Wellness Partners..."*

---

## 3. Verify the Booking

Whether you do Inbound or Outbound, once you finish the booking conversation:
1.  Check your **VS Code Terminal**. You should see logs like `Creating booking...`.
2.  Check your **Local Dashboard** (`http://localhost:3000`). The new appointment should appear there.
