const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const authRoutes = require('./routes/v1/auth.routes');
const tasksRoutes = require('./routes/v1/tasks.routes');
const { errorHandler } = require('./middlewares/error.middleware');

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ status: 'ok', name: 'Authify API' }));

// versioned routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks', tasksRoutes);

// central error handler
app.use(errorHandler);

module.exports = app;


