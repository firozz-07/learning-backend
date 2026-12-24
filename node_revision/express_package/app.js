const express = require('express');
const app = express();
const PORT = 3000;

// Basic GET route
app.get('/users', (req, res) => {
  res.status(200).json([
    { id: 1, name: 'Aarav' },
    { id: 2, name: 'Priya' }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
