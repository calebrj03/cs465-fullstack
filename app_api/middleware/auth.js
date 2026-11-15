
const jwt = require('jsonwebtoken');
const User = require('../models/user');

// Verify that the request contains a valid JWT
const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: 'Authorization token required'
        });
    }

    const parts = authHeader.trim().split(/\s+/);

    if (
        parts.length !== 2 ||
        parts[0] !== 'Bearer' ||
        !parts[1]
    ) {
        return res.status(401).json({
            message: 'Invalid authorization header format'
        });
    }

    if (!process.env.JWT_SECRET) {
        console.error('JWT_SECRET is not configured');

        return res.status(500).json({
            message: 'Server authentication configuration error'
        });
    }

    try {
        const decoded = jwt.verify(
            parts[1],
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );

        // Store verified token information
        req.auth = decoded;

        next();
    } catch (err) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
};

// Verify that the authenticated user is an administrator
const requireAdmin = async (req, res, next) => {
    try {
        if (!req.auth || !req.auth._id) {
            return res.status(401).json({
                message: 'Authentication required'
            });
        }

        // Look up current permissions in MongoDB
        const user = await User.findById(req.auth._id);

        if (!user) {
            return res.status(401).json({
                message: 'User account not found'
            });
        }

        if (user.role !== 'admin') {
            return res.status(403).json({
                message: 'Administrator access required'
            });
        }

        next();
    } catch (err) {
        console.error('Authorization error:', err);

        return res.status(500).json({
            message: 'Unable to verify permissions'
        });
    }
};

module.exports = {
    authenticateJWT,
    requireAdmin
};
