export const apiRouter = require('express').Router();
export const healthCheck = (req, res) => res.json({ status: 'ok' });
export const animalRoutes = require('./animalRoutes');
