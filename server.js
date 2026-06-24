// server.js
// Simple Node.js + Express backend for the contact form.
// Install dependencies with: npm install express cors

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the current directory, including index.html.
app.use(express.static(path.join(__dirname)));

// Enable CORS so the front-end can call this back-end from another origin.
// If your HTML and API are served from the same origin, you can remove or restrict this.
app.use(cors());

// Parse incoming JSON request bodies.
app.use(express.json());

// Example contact form endpoint.
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation.
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Os campos nome, email e mensagem são obrigatórios.' });
  }

  if (typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'Por favor, forneça um email válido.' });
  }

  // Simulate saving or sending an email.
  // In a real application, you would persist this data in a database or send it via an email service.
  console.log('Contact form received:');
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Message: ${message}`);

  // Example success response.
  return res.status(200).json({ message: 'Obrigado! Sua mensagem foi recebida com sucesso.' });
});

// Optional health check endpoint.
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
