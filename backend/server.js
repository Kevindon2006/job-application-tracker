// server.js - Node.js REST API
const express = require('express');
const cors = require('cors'); // To allow frontend (localhost:5500) to talk to backend (localhost:3000)
const app = express();
const PORT = 3000;

// Middleware Setup
// Enable CORS for all origins (simple setup)
app.use(cors()); 
// Middleware to parse incoming JSON requests
app.use(express.json());

// Basic in-memory data store for applications (For simplicity, not using a real database)
let applications = [
    { id: 1, company: 'Google', position: 'Software Engineer', status: 'Applied', date: '2024-10-01' },
    { id: 2, company: 'Microsoft', position: 'Developer', status: 'Interviewing', date: '2024-10-05' },
    { id: 3, company: 'Amazon', position: 'Cloud Architect', status: 'Rejected', date: '2024-10-10' }
];
let nextId = applications.length + 1;

// --- API Routes ---

// 1. GET Route: Fetch all applications
app.get('/api/applications', (req, res) => {
    console.log('GET request received for all applications.');
    res.json(applications);
});

// 2. POST Route: Add a new application
app.post('/api/applications', (req, res) => {
    const newApp = req.body;
    
    // Basic validation
    if (!newApp.company || !newApp.position) {
        return res.status(400).json({ message: 'Company and Position are required.' });
    }

    const application = {
        id: nextId++,
        company: newApp.company,
        position: newApp.position,
        status: newApp.status || 'Applied', // Default status
        date: new Date().toISOString().split('T')[0] // Today's date
    };

    applications.push(application);
    console.log(`New application added: ${application.company}`);
    
    // Send back the newly created application (with ID)
    res.status(201).json(application); 
});

// Start the server
app.listen(PORT, () => {
    console.log(`Backend Server started at http://localhost:${PORT}`);
    console.log('Use Ctrl+C to stop the server.');
});