// Import Express
const express = require("express");

// Create a router object
const router = express.Router();

// Import controller function
const {
    checkLimit
} = require("../controllers/rateLimit.controller");

/*
 * POST /rate-limit/check
 *
 * When someone sends a POST request to this URL,
 * Express calls checkLimit().
 */
router.post("/check", checkLimit);

// Export router
module.exports = router;