const express = require('express');
const multer = require('multer');
const path = require('path');
const imageRouter = require('./routes/imageRoute');


const app = express();

app.use('/api', imageRouter);

module.exports = app;


