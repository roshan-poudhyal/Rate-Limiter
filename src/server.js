// Import the configured Express application
const app = require("./app");

// Port number where our server will run
const PORT = 3000;

/*
 * Start listening for incoming requests.
 *
 * Once this runs successfully,
 * our API becomes available at:
 *
 * http://localhost:3000
 */
app.listen(PORT, () => {
    console.log(`🚀 Rate Limiter running on port ${PORT}`);
});