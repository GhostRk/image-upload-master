const express = require('express');
const uploadImage = require('../middlewares/uploadImage');
const {
  saveImage,
  downloadImage,
} = require('../controller/imageController');
const router = express.Router();

router.post('/image', uploadImage.single('image') , saveImage);
router.get('/image/:imgId', downloadImage);

module.exports = router;