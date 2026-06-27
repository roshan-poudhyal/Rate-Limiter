
// Import our in-memory "database"
const { getClient, setClient } = require("../db/memoryStore");

/**
 * Get current time in milliseconds.
 * We keep it in a function so it's easy to replace later (testing / mocking).
 */
function now() {
    return Date.now();
}

/**
 * Core Token Bucket Algorithm
 * Decides whether a request is allowed or denied.
 */
function allowRequest(clientId) {

    // Step 1: Fetch existing client state
    let client = getClient(clientId);

    // Step 2: If client is new, initialize its bucket
    if (!client) {
        client = {
            capacity: 10,        // max tokens allowed
            tokens: 10,          // current available tokens
            refillRate: 2,       // tokens added per second
            lastRefill: now()    // last time we updated tokens
        };
    }

    const currentTime = now();

    // Step 3: Calculate how much time has passed since last update
    const timePassedInSeconds = (currentTime - client.lastRefill) / 1000;

    // Step 4: Calculate how many new tokens should be added
    const tokensToAdd = timePassedInSeconds * client.refillRate;

    // Step 5: Refill tokens, but never exceed max capacity
    client.tokens = Math.min(
        client.capacity,
        client.tokens + tokensToAdd
    );

    // Step 6: Update last refill time
    client.lastRefill = currentTime;

    // Step 7: Decision logic (the actual rate limiting)
    if (client.tokens >= 1) {

        // We allow request and consume 1 token
        client.tokens -= 1;

        // Save updated state back to memory store
        setClient(clientId, client);

        return {
            allow: true,
            remaining: client.tokens
        };
    }

    // If no tokens available → deny request
    setClient(clientId, client);

    return {
        allow: false,
        remaining: 0
    };
}

module.exports = {
    allowRequest
};