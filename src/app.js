const path = require('path');
const express = require('express');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const usersRoutes = require('./routes/usersRoutes');
const authenticationsRoutes = require('./routes/authenticationsRoutes');
const companiesRoutes = require('./routes/companiesRoutes');
const categoriesRoutes = require('./routes/categoriesRoutes');
const jobsRoutes = require('./routes/jobsRoutes');
const applicationsRoutes = require('./routes/applicationsRoutes');
const bookmarksRoutes = require('./routes/bookmarksRoutes');
const documentsRoutes = require('./routes/documentsRoutes');
const profileRoutes = require('./routes/profileRoutes');

const app = express();

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Register routes
app.use('/users', usersRoutes);
app.use('/authentications', authenticationsRoutes);
app.use('/companies', companiesRoutes);
app.use('/categories', categoriesRoutes);
app.use('/jobs', jobsRoutes);
app.use('/applications', applicationsRoutes);
app.use('/bookmarks', bookmarksRoutes);
app.use('/documents', documentsRoutes);
app.use('/profile', profileRoutes);

// Root endpoint
app.get('/', (req, res) => {
  return res.status(200).json({
    status: 'success',
    message: 'OpenJob API is running',
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

module.exports = app;
