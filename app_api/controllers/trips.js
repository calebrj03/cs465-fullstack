const mongoose = require('mongoose');
const Trip = require('../models/travlr');

// Handle database errors
const handleDatabaseError = (err, res) => {
    if (err.code === 11000) {
        return res.status(409).json({
            message: 'A trip with this code already exists'
        });
    }

    if (err instanceof mongoose.Error.ValidationError ||
        err instanceof mongoose.Error.CastError) {
        return res.status(400).json({
            message: 'Invalid trip information',
            details: err.message
        });
    }

    console.error('Database error:', err);

    return res.status(500).json({
        message: 'An internal database error occurred'
    });
};

// GET: /trips
// Returns trips with optional database filtering and sorting
const tripsList = async (req, res) => {
    try {
        const filter = {};
        const sort = {};

        // Filter trips by maximum price
        if (req.query.maxPrice !== undefined) {
            const rawPrice = req.query.maxPrice;

            if (typeof rawPrice !== 'string' ||
                rawPrice.trim() === '') {
                return res.status(400).json({
                    message: 'Maximum price must be a valid number'
                });
            }

            const maxPrice = Number(rawPrice);

            if (!Number.isFinite(maxPrice) || maxPrice < 0) {
                return res.status(400).json({
                    message: 'Maximum price must be a valid non-negative number'
                });
            }

            filter.perPerson = { $lte: maxPrice };
        }

        // Sort trips directly within MongoDB
        switch (req.query.sort) {
            case 'price-asc':
                sort.perPerson = 1;
                break;

            case 'price-desc':
                sort.perPerson = -1;
                break;

            case 'name-asc':
                sort.name = 1;
                break;

            case 'name-desc':
                sort.name = -1;
                break;
        }

        const trips = await Trip
            .find(filter)
            .sort(sort)
            .exec();

        return res.status(200).json(trips);

    } catch (err) {
        return handleDatabaseError(err, res);
    }
};

// GET: /trips/:tripCode
// Returns a single trip
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Trip
            .find({ code: req.params.tripCode })
            .exec();

        if (trip.length === 0) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trip);

    } catch (err) {
        return handleDatabaseError(err, res);
    }
};

// POST: /trips
// Adds a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const newTrip = await Trip.create({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });

        return res.status(201).json(newTrip);

    } catch (err) {
        return handleDatabaseError(err, res);
    }
};

// PUT: /trips/:tripCode
// Updates an existing trip
const tripsUpdateTrip = async (req, res) => {
    try {
        const trip = await Trip.findOneAndUpdate(
            { code: req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trip);

    } catch (err) {
        return handleDatabaseError(err, res);
    }
};

// DELETE: /trips/:tripCode
// Deletes an existing trip
const tripsDeleteTrip = async (req, res) => {
    try {
        const trip = await Trip.findOneAndDelete({
            code: req.params.tripCode
        });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json({
            message: 'Trip deleted successfully'
        });

    } catch (err) {
        return handleDatabaseError(err, res);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};