# 💖 Love Gallery (Baby Pink) – Upload Photos & Videos

A cute, baby-pink website where your girlfriend can upload and view photos/videos. Files are **stored in Cloudinary** so it works on any host (Render/Railway/Heroku).

## ✨ Features
- Baby pink UI with clean card/grid design
- Upload **images & videos** (MP4, MOV, WEBM)
- Files stored in **Cloudinary** (secure + reliable)
- Mobile-friendly gallery
- No database needed

## 🚀 Quick Start (Local)
1. Install Node 18+
2. Download this project and open a terminal in the folder
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.sample` to `.env` and fill your Cloudinary credentials.
5. Run:
   ```bash
   npm start
   ```
6. Open: http://localhost:3000

## 📦 Cloudinary Setup (Free)
- Create a free account at cloudinary.com
- Find your **Cloud name**, **API Key**, **API Secret** in Dashboard
- Put them in `.env` (see `.env.sample`)
- (Optional) change `CLOUDINARY_FOLDER` to anything you like

## 🌐 Deploy (Render – Free)
1. Push this folder to a new **GitHub** repo.
2. Go to [Render](https://render.com) → New → Web Service.
3. Connect your repo.
4. **Build Command:** `npm install`  
   **Start Command:** `npm start`
5. Add these **Environment Variables** in Render:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
   - (optional) `CLOUDINARY_FOLDER` and `DELETE_TOKEN`
6. Deploy. Your public URL appears after deploy (e.g., `https://love-gallery.onrender.com`).

## 🧹 Optional: Delete Media
POST to `/delete/:public_id?token=YOUR_DELETE_TOKEN` if you set `DELETE_TOKEN` in `.env`.
(You can find `public_id` in Cloudinary Media Library → asset details.)

## 🔒 Notes
- Do **not** commit your `.env` with secrets.
- Free Render services may spin down when idle; waking up may take a few seconds.
- If you prefer different storage (e.g., Supabase, Firebase), you can adapt easily.

Enjoy! 💗
