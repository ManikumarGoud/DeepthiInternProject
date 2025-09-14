const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const { port } = require('./config');
const createError = require('http-errors');

const authRoutes = require('./routes/authRoutes');
const companyRoutes = require('./routes/companyRoutes');

const app = express();

app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/company', companyRoutes);

// Health Check
app.get('/health', (req, res) => res.send({ status: 'ok' }));

// 404 Handler
app.use((req, res, next) => next(createError(404, 'Not found')));

// Error Handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ success: false, message: err.message });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
