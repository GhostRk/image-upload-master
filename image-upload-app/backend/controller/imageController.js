const mongoose = require('mongoose');
const Image = require('../models/image.model');

async function saveImage(req, res, next) {

    try{
     const image = req.file;
     if (!image) {
        return res.status(400).json({ message: 'No image file provided' });
     }
     const imageData = await Image.create({
        data: image.buffer,
        contentType: image.mimetype,
        originalName: image.originalname,
     });
 
    return res.status(201).json({
      id: imageData._id,
      originalName: imageData.originalName,
      message: 'Image uploaded',
    });
    } 
        
        catch (error) {
            next(error);
        }
 
}



async function downloadImage(req, res, next) {
  const { imgId } = req.params;
  try{
    const image = await Image.findById(imgId);
    if (!image) {
      return res.status(404).json({ message: 'Image not found' });
    }
    res.set('Content-Type', image.contentType);
    res.send(image.data);
  }
  catch (error) {
    next(error);
  }
}

module.exports = { saveImage, downloadImage };
