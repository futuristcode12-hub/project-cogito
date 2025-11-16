const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Route for home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Route for about page
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'about.html'));
});

// Route for cogito page
app.get('/cogito', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'cogito.html'));
});

// Route for events page
app.get('/events', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'events.html'));
});

// Route for vision page
app.get('/vision', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'vision.html'));
});

// Route for team page
app.get('/team', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'team.html'));
});

// Route for contact page
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// Start server
app.listen(port, () => {
    console.log(`🚀 Project Cogito website running at http://localhost:${port}`);
    console.log(`📍 Press Ctrl+C to stop the server`);
});