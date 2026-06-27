// We are using Map as a fake database in memory.
// This means data will live only while the server is running.
const store = new Map();

/**
  * Fetch stored data for a given client.
 * If nothing exists, it returns undefined.
 */
function getClient(clientId) {
    return store.get(clientId);
}

/**
 * Save or update data for a client.
 * If the client already exists, it overwrites the old value.
 */
function setClient(clientId, data) {
    store.set(clientId, data);
}

/**
 * Export functions so other files (like services) can use this storage.
 */
module.exports = {
    getClient,
    setClient
};