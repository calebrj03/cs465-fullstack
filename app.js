// Load environment variables
require('dotenv').config();

const express = require('express');
const path = require('path');
const hbs = require('hbs');

// Connect to database
require('./app_api/models/db');

// Authentication
const passport = require('passport');
require('./app_api/config/passport');

const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travlr');
const apiRouter = require('./app_api/routes/index');

const app = express();
const port = 3000;

// Set up the views folder and Handlebars view engine
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Register Handlebars partials
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// Enable CORS for the Angular application
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
    res.header(
        'Access-Control-Allow-Headers',
        'Origin, X-Requested-With, Content-Type, Accept, Authorization'
    );
    res.header(
        'Access-Control-Allow-Methods',
        'GET, POST, PUT, DELETE, OPTIONS'
    );

    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }

    next();
});

// Parse incoming JSON data
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve static files from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// Initialize Passport authentication
app.use(passport.initialize());

// Routes
app.use('/', indexRouter);
app.use('/travel', travelRouter);

// API routes
app.use('/api', apiRouter);

// Handle unauthorized access
app.use((err, req, res, next) => {
    if (err.name === 'UnauthorizedError') {
        return res.status(401).json({
            message: err.name + ': ' + err.message
        });
    }

    next(err);
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});