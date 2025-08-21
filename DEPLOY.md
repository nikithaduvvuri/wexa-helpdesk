
# DEPLOY — Wexa Smart Helpdesk

This guide gets you from local files to live URLs on **Render (API)**, **Vercel (client)**, and **MongoDB Atlas**.

---

## 0) Requirements
- Node 18+
- Git installed
- A GitHub account (yours)
- Accounts on: MongoDB Atlas, Render, Vercel

---

## 1) Create GitHub repo & push code

```bash
# unzip the project first, then inside the project root:
git init
git branch -M main
git remote add origin https://github.com/<your-username>/wexa-helpdesk.git
git add .
git commit -m "Smart Helpdesk initial commit"
git push -u origin main
```

> Replace `<your-username>` with your GitHub username.

If you prefer a script, run:
```bash
bash scripts/push_to_github.sh <your-username> wexa-helpdesk
```

---

## 2) MongoDB Atlas
1. Create a free cluster.
2. Create a DB user (username/password).
3. Get your connection string (Drivers → Node):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/helpdesk
   ```
4. Whitelist IP: `0.0.0.0/0` (or specific IP if you prefer).

---

## 3) Deploy API on Render
1. New → **Web Service** → Connect GitHub → choose your `wexa-helpdesk` repo.
2. Set **Root Directory**: `api`
3. Build Command:
   ```
   npm install
   ```
4. Start Command:
   ```
   npm start
   ```
5. Environment Variables:
   - `MONGO_URI` — your Atlas URI
   - `JWT_SECRET` — a long random string
   - `AUTO_CLOSE_ENABLED` — `true`
   - `CONFIDENCE_THRESHOLD` — `0.78`
   - `STUB_MODE` — `true`

After deploy, verify:
```
https://<your-api>.onrender.com/healthz
```

### Seed the DB
On Render → **Shell**:
```bash
node scripts/seed.js
```

---

## 4) Deploy Client on Vercel
1. Import your GitHub repo → select the **client/** folder as the project root.
2. Add env var:
   - `VITE_API_BASE = https://<your-api>.onrender.com`
3. Deploy. You’ll get a Vercel URL:
   ```
   https://wexa-helpdesk.vercel.app
   ```

---

## 5) Submit to Wexa
- Frontend URL (Vercel)
- Backend URL (Render `/healthz` OK)
- Optional: GitHub repo URL

---

## Troubleshooting
- API 500 on start → check `MONGO_URI` and network access (Atlas IP allowlist).
- Agent suggestion is empty → make sure `scripts/seed.js` ran successfully.
- Client can't reach API → confirm `VITE_API_BASE`, CORS is permissive by default.

---

## Local run (optional)
```bash
# API
cd api
cp .env.example .env   # adjust MONGO_URI if needed
npm install
npm run dev

# Client
cd ../client
npm install
npm run dev
```
