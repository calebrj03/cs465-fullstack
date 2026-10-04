const mongoose = require('mongoose');
const Trip = require('../models/travlr');

// GET: /trips
// Returns a list of all the trips
const tripsList = async (req, res) => {
    Trip
        .find({})
        .exec()
        .then((trips) => {
            if (!trips || trips.length === 0) {
                return res
                    .status(404)
                    .json({ "message": "trips not found" });
            } else {
                return res
                    .status(200)
                    .json(trips);
            }
        })
        .catch((err) => {
            return res
                .status(404)
                .json(err);
        });
};

// GET: /trips/:tripCode
// Returns a single trip
const tripsFindByCode = async (req, res) => {
    Trip
        .find({ 'code': req.params.tripCode })
        .exec()
        .then((trip) => {
            if (!trip || trip.length === 0) {
                return res
                    .status(404)
                    .json({ "message": "trip not found" });
            } else {
                return res
                    .status(200)
                    .json(trip);
            }
        })
        .catch((err) => {
            return res
                .status(404)
                .json(err);
        });
};

module.exports = {
    tripsList,
    tripsFindByCode
};