/**
 * Express Application Setup.
 *
 * This file configures middleware and mounts routes.
 * It does NOT start the server — that's done in server.js
 * so the app can be imported independently for testing.
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const config = require('./config');
const routes = require('./routes');
const rateLimiter = require('./middlewares/rateLimiter');
const errorHandler = require('./middlewares/errorHandler');
const ApiError = require('./utils/ApiError');

const app = express();

/* ------------------------------------------------------------------ */
/*  Global Middleware                                                    */
/* ------------------------------------------------------------------ */

// Security headers
app.use(helmet());

// CORS
app.use(cors());

// Request logging (skip in test)
if (config.env !== 'test') {
  app.use(morgan('dev'));
}

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting (applied to all routes)
app.use(rateLimiter);

/* ------------------------------------------------------------------ */
/*  Routes                                                              */
/* ------------------------------------------------------------------ */

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
app.use('/api', routes);

/* ------------------------------------------------------------------ */
/*  Error Handling                                                      */
/* ------------------------------------------------------------------ */

// Catch 404 — no route matched
app.use((_req, _res, next) => {
  next(ApiError.notFound('Route not found'));
});

// Centralized error handler (must be last)
app.use(errorHandler);

module.exports = app;

