const express = require('express');
const path = require('path');
const hbs = require('hbs');

// Connect to database
require('./app_api/models/db');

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

// Serve static files from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', indexRouter);
app.use('/travel', travelRouter);

// API routes
app.use('/api', apiRouter);

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});