const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors()); // Allows your client to make requests

// A test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Hello from the server! 👋' });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});