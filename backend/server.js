const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const createError = require('http-errors');
const connectDB = require('./config/db');

const app = express();

// Database
connectDB();

// Middleware
app.use(bodyParser.json({ limit: '50mb' }));
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Origin, X-Requested-With, Content-Type, Accept, Authorization',
    exposedHeaders: ["set-cookie"]
}));

// Routes
app.use('/api', require('./routes/anc'));
app.use('/api', require('./routes/zipupload'));
app.use('/api', require('./routes/queryTable'));
app.use('/api', require('./routes/s_opioid_w'));


// Port
const port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

// 404 Error
app.use((req, res, next) => {
    next(createError(404));
});

// Error handler
app.use(function (err, req, res, next) {
    console.error(err.message);
    if (!err.statusCode) err.statusCode = 500;
    res.status(err.statusCode).send(err.message);
});
