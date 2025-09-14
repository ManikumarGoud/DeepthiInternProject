const express = require('express');
const { body } = require('express-validator');
const companyController = require('../controllers/companyController');
const authenticateJWT = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validationMiddleware');
const multer = require('multer');

const router = express.Router();
const upload = multer({ dest: 'uploads/' }); // temp folder for uploads

const companyValidation = [
  body('company_name').notEmpty(),
  body('address').notEmpty(),
  body('city').notEmpty(),
  body('state').notEmpty(),
  body('country').notEmpty(),
  body('postal_code').notEmpty(),
  body('industry').notEmpty(),
];

// Create company profile
router.post(
  '/register',
  authenticateJWT,
  companyValidation,
  validateRequest,
  companyController.registerCompany
);

router.get('/profile', authenticateJWT, companyController.getCompanyProfile);

router.put(
  '/profile',
  authenticateJWT,
  companyValidation,
  validateRequest,
  companyController.updateCompanyProfile
);

// Upload logo image
router.post(
  '/upload-logo',
  authenticateJWT,
  upload.single('logo'),
  companyController.uploadLogo
);

// Upload banner image
router.post(
  '/upload-banner',
  authenticateJWT,
  upload.single('banner'),
  companyController.uploadBanner
);

module.exports = router;
