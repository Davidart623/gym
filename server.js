const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  console.log('Contact form submission:', { name, email, message });

  // TODO: replace this with real email or database integration
  return res.json({ status: 'success', message: 'Thanks! Your message has been received.' });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'gym.html'));
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
