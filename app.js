const express = require('express');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello Pratheeksha you API is working!');
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'Ok' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});