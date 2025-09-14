const cloudinary = require('cloudinary').v2;
const { cloudinaryConfig } = require('../config');

cloudinary.config({
  cloud_name: cloudinaryConfig.cloudName,
  api_key: cloudinaryConfig.apiKey,
  api_secret: cloudinaryConfig.apiSecret,
});

const uploadImage = async (filePath) => {
  return await cloudinary.uploader.upload(filePath, {
    folder: 'company_module',
  });
};

module.exports = { cloudinary, uploadImage };
