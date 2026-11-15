
const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

const {
    authenticateJWT,
    requireAdmin
} = require('../middleware/auth');

// Public registration and login
router.post('/register', authController.register);
router.post('/login', authController.login);

// Public trip listing and administrator-only creation
router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(
        authenticateJWT,
        requireAdmin,
        tripsController.tripsAddTrip
    );

// Public trip details and administrator-only modifications
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(
        authenticateJWT,
        requireAdmin,
        tripsController.tripsUpdateTrip
    )
    .delete(
        authenticateJWT,
        requireAdmin,
        tripsController.tripsDeleteTrip
    );

module.exports = router;
