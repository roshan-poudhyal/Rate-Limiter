// Import the token bucket algorithm
const {
    allowRequest
} = require("../services/tokenBucket.service");

/*
 * Controller for checking whether
 * a request should be allowed.
 */
function checkLimit(req, res) {

    // Read clientId from request body
    const { clientId } = req.body;

    // Ask our token bucket algorithm
    // whether this request is allowed.
    const result = allowRequest(clientId);

    // Send remaining tokens as a response header
    res.set("X-RateLimit-Remaining", result.remaining);

    // Return appropriate response
    if (result.allow) {
        return res.json({
            status: "ALLOW"
        });
    }

    return res.status(429).json({
        status: "DENY"
    });
}

module.exports = {
    checkLimit
};