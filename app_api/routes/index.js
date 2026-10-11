const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// GET list of trips
// POST a new trip
router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(tripsController.tripsAddTrip);

// GET, PUT, and DELETE a trip by trip code
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(tripsController.tripsUpdateTrip)
    .delete(tripsController.tripsDeleteTrip);

module.exports = router;