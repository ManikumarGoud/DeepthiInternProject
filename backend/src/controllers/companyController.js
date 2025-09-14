const db = require('../services/db');
const createError = require('http-errors');
const sanitizeHtml = require('sanitize-html');

exports.registerCompany = async (req, res, next) => {
  try {
    const {
      company_name,
      address,
      city,
      state,
      country,
      postal_code,
      website,
      industry,
      founded_date,
      description,
      social_links,
    } = req.body;

    const owner_id = req.user.id;

    // Sanitize strings
    const safeDesc = description ? sanitizeHtml(description) : null;
    const safeWebsite = website ? sanitizeHtml(website) : null;
    const safeSocialLinks = social_links ? JSON.stringify(social_links) : null;

    // Insert into company_profile, with optional logo_url, banner_url null initially
    const result = await db.query(
      `INSERT INTO company_profile(owner_id, company_name, address, city, state, country, postal_code,
        website, industry, founded_date, description, social_links)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       RETURNING *`,
      [
        owner_id,
        company_name,
        address,
        city,
        state,
        country,
        postal_code,
        safeWebsite,
        industry,
        founded_date || null,
        safeDesc,
        safeSocialLinks,
      ]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

exports.getCompanyProfile = async (req, res, next) => {
  try {
    const owner_id = req.user.id;

    const result = await db.query('SELECT * FROM company_profile WHERE owner_id = $1', [owner_id]);

    if (result.rowCount === 0) return next(createError(404, 'Company profile not found'));

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

exports.updateCompanyProfile = async (req, res, next) => {
  try {
    const {
      company_name,
      address,
      city,
      state,
      country,
      postal_code,
      website,
      industry,
      founded_date,
      description,
      social_links,
    } = req.body;
    const owner_id = req.user.id;

    // Sanitize inputs
    const safeDesc = description ? sanitizeHtml(description) : null;
    const safeWebsite = website ? sanitizeHtml(website) : null;
    const safeSocialLinks = social_links ? JSON.stringify(social_links) : null;

    const updateQuery = `
      UPDATE company_profile SET
      company_name = $1,
      address = $2,
      city = $3,
      state = $4,
      country = $5,
      postal_code = $6,
      website = $7,
      industry = $8,
      founded_date = $9,
      description = $10,
      social_links = $11,
      updated_at = CURRENT_TIMESTAMP
      WHERE owner_id = $12
      RETURNING *
    `;

    const result = await db.query(updateQuery, [
      company_name,
      address,
      city,
      state,
      country,
      postal_code,
      safeWebsite,
      industry,
      founded_date || null,
      safeDesc,
      safeSocialLinks,
      owner_id,
    ]);

    if (result.rowCount === 0) return next(createError(404, 'Company profile not found'));

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

exports.uploadLogo = async (req, res, next) => {
  try {
    if (!req.file) return next(createError(400, 'Logo file is required'));

    const owner_id = req.user.id;
    const image = await require('../services/cloudinary').uploadImage(req.file.path);

    // Update DB with logo URL
    const result = await db.query(
      'UPDATE company_profile SET logo_url = $1, updated_at = CURRENT_TIMESTAMP WHERE owner_id = $2 RETURNING logo_url',
      [image.secure_url, owner_id]
    );

    res.json({ success: true, logo_url: result.rows[0].logo_url });
  } catch (error) {
    next(error);
  }
};

exports.uploadBanner = async (req, res, next) => {
  try {
    if (!req.file) return next(createError(400, 'Banner file is required'));

    const owner_id = req.user.id;
    const image = await require('../services/cloudinary').uploadImage(req.file.path);

    // Update DB with banner URL
    const result = await db.query(
      'UPDATE company_profile SET banner_url = $1, updated_at = CURRENT_TIMESTAMP WHERE owner_id = $2 RETURNING banner_url',
      [image.secure_url, owner_id]
    );

    res.json({ success: true, banner_url: result.rows[0].banner_url });
  } catch (error) {
    next(error);
  }
};
