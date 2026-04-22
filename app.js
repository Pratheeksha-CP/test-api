const express = require('express');

const app = express();
const PORT = 3000;

// Root endpoint
app.get('/', (req, res) => {
  res.send('Hello Pratheeksha your API is working!');
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'Ok' });
});

// Start server (important: bind to 0.0.0.0)
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});