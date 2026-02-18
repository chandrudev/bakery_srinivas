/**
 * Server Entry Point.
 *
 * Loads env config and starts the Express server.
 * Keep this file minimal — all app setup lives in app.js.
 */

const app = require('./app');
const config = require('./config');

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════════╗
  ║   🧁  Bakery Srinivas API Server          ║
  ║   Environment : ${config.env.padEnd(24)}║
  ║   Port        : ${String(PORT).padEnd(24)}║
  ║   URL         : http://localhost:${String(PORT).padEnd(9)}║
  ╚════════════════════════════════════════════╝
  `);
});

