const express = require('express');
const cors = require('cors');
const notFound = require('./middlewares/notFound.middleware');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'BKonnect Backend is running',
  });
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;
