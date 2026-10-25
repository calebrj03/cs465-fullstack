# CS 465 Full Stack Development — Travlr Getaways

## Project Overview

For this project, I built a full stack travel website using MongoDB, Express, Angular, and Node.js. The application includes a customer-facing website and an administrative interface for managing travel packages. I also added JWT authentication to secure the admin functions.

## Architecture

I used Express and Handlebars to create dynamic customer-facing pages instead of relying on static HTML. JavaScript handled the application logic, while Angular was used to build the administrative single-page application (SPA). Angular allowed the admin to navigate and manage travel packages without reloading the entire page.

MongoDB was used because it stores data in flexible, JSON-like documents and works well with Node.js. This made it easier to store and retrieve travel package information.

## Functionality

JavaScript is a programming language, while JSON is a format for storing and transferring data. JSON connected the frontend and backend by allowing the API to send travel package information from MongoDB to the website.

I refactored the original HTML into reusable Handlebars templates and created Angular components for the admin interface. This reduced duplicate code, made updates easier, and kept the application organized.

## Testing

I used Postman to test API endpoints and verify that requests worked correctly. GET requests retrieved travel packages, POST added new packages, PUT updated existing packages, and DELETE removed them.

I also implemented JWT authentication to protect administrative endpoints. This required testing login functionality and making sure protected requests required a valid token.

## Reflection

This course helped me understand how frontend and backend development work together. I gained experience with the MEAN stack, API testing, GitHub, debugging, and authentication. Working through errors and connecting the different parts of the application improved my problem-solving skills. These skills will help me as I work toward a career in software development.
