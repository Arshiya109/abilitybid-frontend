# Deploy AbilityBid online (easiest way)

Use **3 free services**:

| Part | Service | Why |
|------|---------|-----|
| Database | [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) | Free MongoDB in the cloud |
| Backend API + uploads | [Render](https://render.com) | Free Node.js hosting |
| Frontend (phones & laptops) | [Vercel](https://vercel.com) | Free React hosting, HTTPS, mobile-friendly |

Total cost: **$0** on free tiers.

---

## Before you start

1. Push this project to **GitHub** (create a repo → upload code).
2. Have a GitHub account for Render and Vercel.

---

## Step 1 — MongoDB Atlas (5–10 minutes)

1. Go to https://www.mongodb.com/cloud/atlas/register  
2. Create a **free M0 cluster** (any cloud region close to you).  
3. **Database Access** → Add user → username + password (save them).  
4. **Network Access** → Add IP Address → **Allow access from anywhere** (`0.0.0.0/0`) so Render can connect.  
5. **Database** → Connect → **Drivers** → copy the connection string, e.g.  
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/abilitybid?retryWrites=true&w=majority`  
6. Replace `<password>` with your real password (URL-encode special characters like `@` → `%40`).

---

## Step 2 — Backend on Render (10 minutes)

1. https://dashboard.render.com → **New +** → **Web Service**  
2. Connect your **GitHub** repo.  
3. Settings:

   | Field | Value |
   |-------|--------|
   | **Name** | `abilitybid-api` (or any name) |
   | **Root Directory** | `backend` |
   | **Runtime** | Node |
   | **Build Command** | `npm install` |
   | **Start Command** | `npm start` |
   | **Instance type** | Free |

4. **Environment variables** (Environment → Add):

   | Key | Value |
   |-----|--------|
   | `MONGO_URI` | Your Atlas connection string from Step 1 |
   | `JWT_SECRET` | A long random string (e.g. 32+ characters) |
   | `FRONTEND_URL` | Leave empty for now; add Vercel URL after Step 3 |

5. Click **Create Web Service**. Wait until status is **Live**.  
6. Copy your API URL, e.g. `https://abilitybid-api.onrender.com`  
7. Test in browser: `https://YOUR-API.onrender.com/api/health` → should show `{"ok":true,...}`

**Note:** Free Render sleeps after ~15 min idle; first request may take 30–60 seconds to wake up.

**Uploaded images:** Stored on the server disk. On free Render they can be lost if the service is redeployed. Fine for demos; for production later use Cloudinary or S3.

---

## Step 3 — Frontend on Vercel (5 minutes)

1. https://vercel.com → **Add New** → **Project** → import the same GitHub repo.  
2. Settings:

   | Field | Value |
   |-------|--------|
   | **Framework Preset** | Create React App |
   | **Root Directory** | `frontend` |
   | **Build Command** | `npm run build` |
   | **Output Directory** | `build` |

3. **Environment variables**:

   | Key | Value |
   |-----|--------|
   | `REACT_APP_API_URL` | `https://YOUR-API.onrender.com/api` (your Render URL + `/api`) |

4. **Deploy**. Copy your site URL, e.g. `https://abilitybid.vercel.app`

---

## Step 4 — Connect frontend and backend (CORS)

1. Back on **Render** → your web service → **Environment**  
2. Set:

   ```
   FRONTEND_URL=https://YOUR-SITE.vercel.app
   ```

   (Use your exact Vercel URL, no trailing slash.)

3. **Save** → Render will redeploy automatically.

4. Open your Vercel site on phone or laptop — register, login, browse artworks.

---

## Step 5 — Default admin (optional)

After the backend is live once, you can log in as:

- **Email:** `admin@abilitybid.com`  
- **Password:** `admin123`  

Change this password after first login in production.

---

## Mobile & laptop access

- The Vercel URL works in **any browser** on phone, tablet, or laptop.  
- The app already uses a responsive layout (`viewport` meta tag).  
- Share the Vercel link with users — no app store needed.

---

## Checklist if something fails

| Problem | Fix |
|---------|-----|
| Blank page / API errors | Check `REACT_APP_API_URL` on Vercel ends with `/api` |
| CORS error in browser console | `FRONTEND_URL` on Render must match Vercel URL exactly |
| MongoDB connection failed | Atlas IP allow list `0.0.0.0/0`; correct password in `MONGO_URI` |
| Slow first load | Render free tier waking up — wait and refresh |
| Images missing after redeploy | Re-upload artworks or add cloud storage later |
| Real-time bids not updating | Ensure Socket connects to same host as API (no extra config if `REACT_APP_API_URL` is set) |

---

## Quick reference — environment variables

**Render (backend)**

```env
MONGO_URI=mongodb+srv://...
JWT_SECRET=your-long-secret
FRONTEND_URL=https://your-app.vercel.app
PORT=5000
```

**Vercel (frontend)**

```env
REACT_APP_API_URL=https://your-api.onrender.com/api
```

**Local development** (unchanged)

```bash
# backend/.env
MONGO_URI=mongodb://localhost:27017/abilitybid
FRONTEND_URL=http://localhost:3000

# frontend/.env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Alternative (single platform)

If you prefer one host instead of Render + Vercel:

- **Railway** (https://railway.app) — can host API + MongoDB plugin; frontend still often on Vercel.

Atlas + Render + Vercel remains the **simplest free combo** for this project.
