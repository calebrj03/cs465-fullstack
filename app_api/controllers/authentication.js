
const User = require('../models/user');
const passport = require('passport');

// Validate an email address
const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Register a new user
const register = async (req, res) => {
    const { name, email, password } = req.body || {};

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string'
    ) {
        return res.status(400).json({
            message: 'Name, email, and password are required'
        });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || cleanName.length > 100 ||
        !isValidEmail(cleanEmail) || cleanEmail.length > 254) {
        return res.status(400).json({
            message: 'Invalid name or email address'
        });
    }

    if (password.length < 12 || password.length > 128) {
        return res.status(400).json({
            message: 'Password must contain 12 to 128 characters'
        });
    }

    try {
        const user = new User({
            name: cleanName,
            email: cleanEmail
        });

        user.setPassword(password);
        await user.save();

        const token = user.generateJWT();

        return res.status(201).json({ token });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        console.error('Registration error:', err);

        return res.status(500).json({
            message: 'Unable to register user'
        });
    }
};

// Log in an existing user
const login = (req, res) => {
    const { email, password } = req.body || {};

    if (
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({
            message: 'Email and password are required'
        });
    }

    // Normalize email before Passport authentication
    req.body.email = email.trim().toLowerCase();

    passport.authenticate('local', async (err, user) => {
        if (err) {
            console.error('Authentication error:', err);
            return res.status(500).json({
                message: 'Authentication error'
            });
        }

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        try {
            // Upgrade older password hashes after successful login
            if ((user.passwordIterations || 1000) < 600000) {
                user.setPassword(password);
                await user.save();
            }

            const token = user.generateJWT();

            return res.status(200).json({ token });
        } catch (error) {
            console.error('Login error:', error);

            return res.status(500).json({
                message: 'Unable to complete login'
            });
        }
    })(req, res);
};

module.exports = {
    register,
    login
};
