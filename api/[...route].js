'use strict';

// Vercel Serverless Function: expone la aplicación Express bajo /api/*.
const { app } = require('../backend/server');
module.exports = app;
