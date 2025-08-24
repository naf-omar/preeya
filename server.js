/**
 * Love Gallery - Baby Pink Upload Site
 * Storage: Cloudinary (images + videos)
 * View: EJS
 * Host-friendly: Works on Render/Railway/Heroku/etc. (no local disk reliance)
 */
require('dotenv').config();
const express = require('express');
const path = require('path');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

const app = express();

// Configure Cloudinary via env vars
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer + Cloudinary storage
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    return {
      folder: process.env.CLOUDINARY_FOLDER || 'love-gallery',
      resource_type: 'auto', // supports images & videos
      allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'mp4', 'mov', 'webm'],
      use_filename: false,
      unique_filename: true,
    };
  },
});
const upload = multer({ storage });

// App config
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/public', express.static(path.join(__dirname, 'public')));

// Home: list latest uploads from Cloudinary
app.get('/', async (req, res) => {
  try {
    const folder = process.env.CLOUDINARY_FOLDER || 'love-gallery';
    // Use Search API to get recent resources in folder
    const result = await cloudinary.search
      .expression(`folder:${folder}`)
      .with_field('tags')
      .sort_by('created_at', 'desc')
      .max_results(100)
      .execute();

    const files = (result.resources || []).map(r => ({
      url: r.secure_url,
      type: r.resource_type, // 'image' or 'video'
      public_id: r.public_id,
      format: r.format,
      created_at: r.created_at
    }));

    res.render('index', { files, folder });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching gallery.');
  }
});

// Upload endpoint
app.post('/upload', upload.single('file'), (req, res) => {
  // Uploaded file info available at req.file
  res.redirect('/');
});

// Optional: delete (protect with simple token)
app.post('/delete/:public_id', async (req, res) => {
  try {
    if (!process.env.DELETE_TOKEN) return res.status(403).send('Deletion disabled');
    const token = req.query.token;
    if (token !== process.env.DELETE_TOKEN) return res.status(403).send('Forbidden');
    const publicId = req.params.public_id;
    // Destroy works for both image and video if resource_type is set to 'upload'
    await cloudinary.uploader.destroy(publicId, { resource_type: 'video' });
    await cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
    res.redirect('/');
  } catch (e) {
    console.error(e);
    res.status(500).send('Failed to delete');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`💖 Love Gallery running at http://localhost:${PORT}`);
});
