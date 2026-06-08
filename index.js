const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Health check endpoint for Vercel
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Form submission endpoint (receives data sent to Formspree)
app.post('/api/contact', (req, res) => {
  const { name, businessType, frustration } = req.body;
  console.log('Contact form submission:', { name, businessType, frustration });
  res.json({ success: true, message: 'Thank you for your interest!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Apex Data Systems landing page running on http://localhost:${PORT}`);
});
