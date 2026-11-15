
const mongoose = require('mongoose');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const HASH_ITERATIONS = 600000;
const HASH_LENGTH = 64;
const HASH_DIGEST = 'sha512';

// Define the user schema
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        unique: true,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    hash: String,
    salt: String,
    passwordIterations: {
        type: Number,
        default: 1000
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }
});

// Hash a new password using stronger security settings
userSchema.methods.setPassword = function(password) {
    this.salt = crypto.randomBytes(16).toString('hex');

    this.hash = crypto.pbkdf2Sync(
        password,
        this.salt,
        HASH_ITERATIONS,
        HASH_LENGTH,
        HASH_DIGEST
    ).toString('hex');

    this.passwordIterations = HASH_ITERATIONS;
};

// Verify a user's password
userSchema.methods.validPassword = function(password) {
    if (!this.hash || !this.salt) {
        return false;
    }

    const iterations = this.passwordIterations || 1000;

    const calculatedHash = crypto.pbkdf2Sync(
        password,
        this.salt,
        iterations,
        HASH_LENGTH,
        HASH_DIGEST
    );

    const storedHash = Buffer.from(this.hash, 'hex');

    if (calculatedHash.length !== storedHash.length) {
        return false;
    }

    return crypto.timingSafeEqual(calculatedHash, storedHash);
};

// Generate a JSON Web Token for authenticated users
userSchema.methods.generateJWT = function() {
    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is not configured');
    }

    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            name: this.name
        },
        process.env.JWT_SECRET,
        {
            algorithm: 'HS256',
            expiresIn: '1h'
        }
    );
};

// Export the User model
const User = mongoose.model('users', userSchema);

module.exports = User;
