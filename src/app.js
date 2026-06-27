// Import Express framework
const express = require("express");

// Import our rate limit routes
const rateLimitRoutes = require("./routes/rateLimit.routes");

// Create an Express application
const app = express();

/*
 * Tell Express to automatically convert incoming JSON
 * into a JavaScript object.
 *
 * Without this, req.body would be undefined.
 */
app.use(express.json());

/*
 * Register all rate-limit related routes.
 *
 * Every route inside rateLimit.routes.js
 * will automatically start with /rate-limit
 *
 * Example:
 * router.post("/check")
 *
 * becomes:
 *
 * POST /rate-limit/check
 */
app.use("/rate-limit", rateLimitRoutes);
// Export the app so server.js can start it
module.exports = app;