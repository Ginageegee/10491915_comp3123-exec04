// index.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static middleware to serve files from /public
// Put the provided instruction.html in the public folder
app.use(express.static(path.join(__dirname, 'public')));

/**
 * GET /hello
 * Returns plain text "Hello Express JS"
 */
app.get('/hello', (req, res) => {
  res.type('text/plain').send('Hello Express JS');
});

/**
 * GET /user
 * Query parameters: ?firstname=...&lastname=...
 * Defaults: firstname = "Pritesh", lastname = "Patel"
 */
app.get('/user', (req, res) => {
  const firstname = req.query.firstname || 'Pritesh';
  const lastname = req.query.lastname || 'Patel';
  res.json({ firstname, lastname });
});

/**
 * POST /user/:firstname/:lastname
 * Path parameters for firstname and lastname
 */
app.post('/user/:firstname/:lastname', (req, res) => {
  const { firstname, lastname } = req.params;
  res.json({ firstname, lastname });
});

/**
 * POST /users
 * Expects request body as an array of users:
 * [{ "firstname": "Pritesh", "lastname": "Patel" }, ...]
 */
app.post('/users', (req, res) => {
  const users = req.body;
  if (!Array.isArray(users)) {
    return res.status(400).json({ error: 'Expected an array of users in the request body' });
  }
  // optionally validate each user has firstname & lastname
  const validated = users.map(u => ({
    firstname: u.firstname || null,
    lastname: u.lastname || null
  }));
  res.json(validated);
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
