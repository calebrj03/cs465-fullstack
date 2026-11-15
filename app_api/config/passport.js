
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;

const User = require('../models/user');

// Configure local authentication using email and password
passport.use(new LocalStrategy({
    usernameField: 'email',
    passwordField: 'password'
}, async (email, password, done) => {
    try {
        // Normalize email addresses before searching
        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user) {
            return done(null, false, {
                message: 'Invalid email or password'
            });
        }

        // Verify the password against the stored hash
        if (!user.validPassword(password)) {
            return done(null, false, {
                message: 'Invalid email or password'
            });
        }

        return done(null, user);
    } catch (err) {
        return done(err);
    }
}));
