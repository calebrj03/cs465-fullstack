const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;

// Load the User model
const User = require('../models/user');

passport.use(new LocalStrategy({
    usernameField: 'email'
}, async (email, password, done) => {
    try {
        const user = await User.findOne({ email: email });

        if (!user) {
            return done(null, false, {
                message: 'Incorrect email.'
            });
        }

        if (!user.validPassword(password)) {
            return done(null, false, {
                message: 'Incorrect password.'
            });
        }

        return done(null, user);
    } catch (err) {
        return done(err);
    }
}));