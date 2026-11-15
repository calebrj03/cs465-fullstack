
require('dotenv').config();

const express = require('express');
const path = require('path');
const hbs = require('hbs');

require('./app_api/models/db');

const passport = require('passport');
require('./app_api/config/passport');

const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travlr');
const apiRouter = require('./app_api/routes/index');

const app = express();
const port = process.env.PORT || 3000;

// Configure Handlebars
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

hbs.registerPartials(
    path.join(__dirname, 'app_server', 'views', 'partials')
);

// Restrict cross-origin requests to approved origins
const allowedOrigins = (
    process.env.ALLOWED_ORIGINS || 'http://localhost:4200'
).split(',').map(origin => origin.trim());

const allowedMethods = ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'];

app.use((req, res, next) => {
    const origin = req.headers.origin;

    if (origin && allowedOrigins.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Vary', 'Origin');
        res.setHeader(
            'Access-Control-Allow-Headers',
            'Content-Type, Authorization'
        );
        res.setHeader(
            'Access-Control-Allow-Methods',
            allowedMethods.join(', ')
        );
    }

    if (req.method === 'OPTIONS') {
        if (!origin || !allowedOrigins.includes(origin)) {
            return res.sendStatus(403);
        }

        return res.sendStatus(204);
    }

    next();
});

// Parse incoming requests
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve static content
app.use(express.static(path.join(__dirname, 'public')));

// Initialize authentication
app.use(passport.initialize());

// Application routes
app.use('/', indexRouter);
app.use('/travel', travelRouter);
app.use('/api', apiRouter);

// Handle unknown API endpoints
app.use('/api', (req, res) => {
    return res.status(404).json({
        message: 'API endpoint not found.'
    });
});

// Centralized error handling
app.use((err, req, res, next) => {
    if (err.name === 'UnauthorizedError') {
        return res.status(401).json({
            message: 'Authentication required or token invalid.'
        });
    }

    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            message: 'Invalid JSON request.'
        });
    }

    console.error('Application error:', err);

    return res.status(500).json({
        message: 'An internal server error occurred.'
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
