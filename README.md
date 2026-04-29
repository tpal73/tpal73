# taraknathpal.com — Full MERN Stack Website

## 🗂 Project Structure
```
taraknathpal/
├── client/          ← React + Vite (frontend)
│   └── src/
│       ├── components/   ← Navbar, Footer, SectionPanel, ContactForm
│       ├── pages/        ← Home.jsx, AdminDashboard.jsx
│       └── assets/       ← Your photos (img1.b64, img2.b64, img3.b64)
└── server/          ← Node.js + Express + MongoDB (backend)
    ├── models/      ← Message.js (MongoDB schema)
    ├── routes/      ← contact.js (API routes)
    └── index.js     ← Main server entry
```

---

## ✅ STEP 1 — Install Node.js
Download from: https://nodejs.org (choose LTS version)
Verify: open terminal → type `node -v` → should show v18 or higher

---

## ✅ STEP 2 — Install Dependencies
Open terminal in the `taraknathpal/` folder:
```bash
npm run install-all
```
This installs everything for root, client, and server.

---

## ✅ STEP 3 — Set Up MongoDB (Free)
1. Go to: https://www.mongodb.com/cloud/atlas
2. Create free account → Create free cluster
3. Click "Connect" → "Drivers" → copy the connection string
4. It looks like: `mongodb+srv://username:password@cluster0.xyz.mongodb.net/taraknathpal`
5. Open `server/.env` and paste it as `MONGO_URI=...`

---

## ✅ STEP 4 — Set Up Gmail for Contact Form Emails
1. Go to your Google Account → Security → 2-Step Verification → enable it
2. Then go to: https://myaccount.google.com/apppasswords
3. Create an App Password for "Mail"
4. Copy the 16-character password
5. In `server/.env`, set:
   ```
   EMAIL_USER=tpal0080@gmail.com
   EMAIL_PASS=your-16-char-app-password
   ```

---

## ✅ STEP 5 — Run Locally (Test First)
```bash
npm run dev
```
- Frontend runs at: http://localhost:5173
- Backend runs at: http://localhost:5000
- Admin dashboard: http://localhost:5173/admin (password: tarak2025)

---

## 🚀 STEP 6 — Deploy Backend to Railway (Free $5 credit/month)
1. Go to: https://railway.app → Sign up with GitHub
2. Click "New Project" → "Deploy from GitHub repo"
3. Select this repository → select the `server/` folder
4. Add environment variables (same as your .env file)
5. Railway gives you a live URL like: `https://taraknathpal-server.up.railway.app`

---

## 🚀 STEP 7 — Deploy Frontend to Vercel (Free)
1. Go to: https://vercel.com → Sign up with GitHub
2. Click "New Project" → Import this repository → select `client/` folder
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variable: `VITE_API_URL=https://your-railway-url.up.railway.app`
6. Deploy → Vercel gives you: `taraknathpal.vercel.app`

---

## 🌐 STEP 8 — Connect taraknathpal.com
1. Buy domain at: https://godaddy.com or https://namecheap.com (~₹800/year)
2. In Vercel dashboard → Project Settings → Domains → Add `taraknathpal.com`
3. Vercel gives you DNS settings → enter them in GoDaddy/Namecheap
4. Wait 10–30 minutes → your site is LIVE at taraknathpal.com ✅

---

## 📸 Adding Photos Later
Replace the files in `client/src/assets/`:
- `img1.b64` → Your portrait
- `img2.b64` → Travel/wandering photo
- `img3.b64` → Tennis/sports photo

To add sport section photos, convert image to base64:
```python
import base64
with open('your-photo.jpg', 'rb') as f:
    print(base64.b64encode(f.read()).decode())
```
Paste output into the relevant `.b64` file.

---

## 🔐 Admin Dashboard
Visit: `taraknathpal.com/admin`
Password: `tarak2025`
Change password in `server/.env` → `ADMIN_SECRET=your-new-password`

---

## 📞 Support
Email: tpal0080@gmail.com
