require('dotenv').config();

const path = require('path');
const express = require('express');
const methodOverride = require('method-override');
const connectDB = require('./config/db');
const noteRoutes = require('./routes/notes');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// Health check (used by Render)
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));



// Routes
app.get('/', (req, res) => res.redirect('/notes'));
app.use('/notes', noteRoutes);

// 404
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page not found' });
});

// Error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', {
    title: 'Something went wrong',
    message:
      process.env.NODE_ENV === 'production'
        ? 'Please try again in a moment.'
        : err.message,
  });
});

// Start only after the database is connected
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });
