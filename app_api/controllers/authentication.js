const mongoose = require('mongoose');
const User = require('../models/user');
const passport = require('passport');

// Register a new user
const register = async (req, res) => {
    // Check that all required fields are provided
    if (!req.body.name || !req.body.email || !req.body.password) {
        return res.status(400).json({
            message: 'All fields required'
        });
    }

    try {
        // Create a new user
        const user = new User();

        user.name = req.body.name;
        user.email = req.body.email;
        user.setPassword(req.body.password);

        // Save the user to MongoDB
        await user.save();

        // Generate a JWT for the new user
        const token = user.generateJWT();

        return res.status(200).json({
            token
        });

    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        return res.status(500).json({
            message: 'Unable to register user'
        });
    }
};

// Log in an existing user
const login = (req, res) => {
    // Check that email and password are provided
    if (!req.body.email || !req.body.password) {
        return res.status(400).json({
            message: 'All fields required'
        });
    }

    // Authenticate using Passport
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return res.status(500).json({
                message: 'Authentication error'
            });
        }

        if (!user) {
            return res.status(401).json({
                message: info?.message || 'Invalid email or password'
            });
        }

        // Generate a JWT for the logged-in user
        const token = user.generateJWT();

        return res.status(200).json({
            token
        });
    })(req, res);
};

// Export both controllers
module.exports = {
    register,
    login
};