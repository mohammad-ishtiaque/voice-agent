const Service = require('../models/Service');
const Booking = require('../models/Booking');
const { addMinutes, format, parseISO, isWithinInterval } = require('date-fns');

// Helper to find a service (For MVP, we might default to the first one or search by name)
const getService = async (serviceName) => {
    // Try to find by name
    if (serviceName) {
        const service = await Service.findOne({ name: { $regex: serviceName, $options: 'i' } });
        if (service) return service;
    }
    // Fallback: Return the default/first service (Safest for MVP Demo)
    console.log("Service not found by name, falling back to default.");
    return await Service.findOne();
};

/**
 * Tool: Check Availability
 * Input: { startTime: 'ISOString', serviceName: 'Optional' }
 */
const checkAvailability = async (args) => {
    try {
        console.log("Checking availability with args:", args);
        const { startTime, serviceName } = args;
        
        if (!startTime) {
            return "Please provide a valid date and time checking availability.";
        }

        const service = await getService(serviceName);
        if (!service) return "I couldn't find that service.";

        const requestedStart = parseISO(startTime); // Expecting something like '2023-10-27T14:00:00.000Z'
        const requestedEnd = addMinutes(requestedStart, service.durationMinutes);

        // Check for overlaps
        // Formula: (ExistingStart < RequestedEnd) AND (ExistingEnd > RequestedStart)
        const conflictingBooking = await Booking.findOne({
            serviceId: service._id,
            startTime: { $lt: requestedEnd },
            endTime: { $gt: requestedStart },
            status: 'confirmed'
        });

        if (conflictingBooking) {
            return `Sorry, that time is already booked. The slot is taken.`;
        }

        return `Yes, that time is available! Would you like me to book it for you?`;

    } catch (error) {
        console.error("Error in checkAvailability:", error);
        return "I had trouble checking the schedule. Please try again.";
    }
};

/**
 * Tool: Create Booking
 * Input: { startTime: 'ISOString', customerName: 'String', customerPhone: 'String', serviceName: 'Optional' }
 */
const createBooking = async (args) => {
    try {
        console.log("Creating booking with args:", args);
        const { startTime, customerName, customerPhone, serviceName } = args;

        if (!startTime || !customerName) {
            return "I need the date, time, and your name to make a booking.";
        }

        const service = await getService(serviceName);
        if (!service) return "Service not found.";

        const requestedStart = parseISO(startTime);
        const requestedEnd = addMinutes(requestedStart, service.durationMinutes);

        // Double check availability (Concurrency safe-ish)
        const conflictingBooking = await Booking.findOne({
            serviceId: service._id,
            startTime: { $lt: requestedEnd },
            endTime: { $gt: requestedStart },
            status: 'confirmed'
        });

        if (conflictingBooking) {
            return "I apologize, but that slot was just taken by someone else.";
        }

        const newBooking = await Booking.create({
            serviceId: service._id,
            customerName,
            customerPhone,
            startTime: requestedStart,
            endTime: requestedEnd,
            status: 'confirmed'
        });

        return `Great! I've booked your appointment for ${format(requestedStart, "MMMM do 'at' h:mm a")}.`;

    } catch (error) {
        console.error("Error in createBooking:", error);
        return "I encountered an error while trying to confirm the booking.";
    }
};

/**
 * Tool: Get Available Slots
 * Input: { date: 'ISOString' (YYYY-MM-DD), serviceName: 'Optional' }
 */
const getAvailableSlots = async (args) => {
    try {
        console.log("Getting slots with args:", args);
        const { date, serviceName } = args;
        
        if (!date) return "Please provide the date you want to check.";

        const service = await getService(serviceName);
        if (!service) return "Service not found.";

        // Simple logic: Generate slots for the day and check which are free
        // 9am to 5pm (Operating Hours)
        const dayStart = parseISO(date + "T" + service.operatingHours.start + ":00"); // e.g. 2023-10-27T09:00:00
        const dayEnd = parseISO(date + "T" + service.operatingHours.end + ":00");
        
        const availableSlots = [];
        let currentSlot = dayStart;

        // Loop through the day
        while (currentSlot < dayEnd) {
            const nextSlot = addMinutes(currentSlot, service.durationMinutes);

            // Check DB for this specific slot
            const conflict = await Booking.findOne({
                serviceId: service._id,
                startTime: { $lt: nextSlot },
                endTime: { $gt: currentSlot },
                status: 'confirmed'
            });

            if (!conflict) {
                availableSlots.push(format(currentSlot, "h:mm a"));
            }

            currentSlot = nextSlot;
        }

        if (availableSlots.length === 0) return "I'm sorry, we are fully booked for that date.";
        
        // Return top 5 slots to not overwhelm the voice
        return `We have the following openings: ${availableSlots.slice(0, 5).join(", ")}.`;

    } catch (error) {
        console.error("Error in getAvailableSlots:", error);
        return "I couldn't access the schedule.";
    }
};

// Main Webhook Handler
exports.handleVapiWebhook = async (req, res) => {
    try {
        const payload = req.body;
        const message = payload.message;

        console.log("Received Vapi Webhook:", message.type);

        if (message.type === 'function-call' || message.type === 'tool-calls') {
            // Vapi might send 'function-call' (legacy) or just pass through OpenAI's tool calls
            const toolCalls = message.toolCalls || (message.functionCall ? [message.functionCall] : []);
            
            const results = [];

            for (const call of toolCalls) {
                // OpenAI format: { id: '...', type: 'function', function: { name: '...', arguments: '...' } }
                // Vapi Legacy: { name: '...', parameters: ... }
                
                let functionName = "";
                let args = {};
                let callId = call.id || message.toolCallId;

                if (call.function) {
                    functionName = call.function.name;
                    args = JSON.parse(call.function.arguments || "{}");
                } else {
                    functionName = call.name;
                    args = call.parameters;
                }

                let result = "";
// ... inside handleVapiWebhook ... (Removed incorrect placement)

                if (functionName === 'checkAvailability') {
                    result = await checkAvailability(args);
                } else if (functionName === 'createBooking') {
                    result = await createBooking(args);
                } else if (functionName === 'getAvailableSlots') {
                    result = await getAvailableSlots(args);
                } else {
                    result = "Function not supported.";
                }

                results.push({
                    toolCallId: callId,
                    result: result
                });
            }

            // Response format for Vapi
            return res.json({
                results: results
            });
        }

        // For other message types (status-update, etc.), just acknowledge
        res.status(200).send('OK');

    } catch (error) {
        console.error("Webhook Error:", error);
        res.status(500).send('Server Error');
    }
};
