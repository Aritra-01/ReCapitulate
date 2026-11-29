# Backend Deployment Guide (Free - Render.com)

## Quick Setup (5 minutes)

### 1. Push to GitHub (if not already)
```bash
git add .
git commit -m "Add Dockerfile and Render config for backend deployment"
git push origin main
```

### 2. Create Render Account
- Go to https://render.com
- Sign up with GitHub

### 3. Deploy Backend
1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repo: `Aritra-01/ReCapitulate`
3. Render will auto-detect `render.yaml` and configure:
   - **Name**: `recapitulate-api`
   - **Runtime**: Docker
   - **Plan**: Free
   - **Database**: Auto-creates PostgreSQL (free tier)
4. Click **"Create Web Service"**

### 4. Get Your Backend URL
After deployment (2-3 mins), you'll get:
```
https://recapitulate-api.onrender.com
```

### 5. Update Frontend Deploy Workflow
Edit `.github/workflows/deploy-pages.yml`:
```yaml
env:
  VITE_API_URL: https://recapitulate-api.onrender.com/api
```

### 6. Trigger Frontend Re-deploy
Push any change to main, or go to Actions → "Deploy to GitHub Pages" → "Run workflow"

---

## Alternative: Railway (Also Free)
1. Go to https://railway.app
2. "New Project" → "Deploy from GitHub repo"
3. Select `Aritra-01/ReCapitulate`
4. Railway auto-detects Dockerfile
5. Add PostgreSQL database plugin
6. Get URL like: `https://recapitulate-production.up.railway.app`

---

## Alternative: Fly.io (Free Tier)
```bash
# Install flyctl
curl -L https://fly.io/install.sh | sh

# Launch
fly launch --dockerfile Dockerfile
fly postgres create --name recapitulate-db
fly secrets set DATABASE_URL=... JWT_SECRET=...
fly deploy
```

---

## Verify Backend Works
```bash
# Health check
curl https://recapitulate-api.onrender.com/health

# Admin login
curl -X POST https://recapitulate-api.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"aridrive831@gmail.com","password":"Admin@2024!SecureKey#ReCapitulate"}'
```

---

## CORS Note
The backend already has CORS configured for all origins. If you deploy to a custom domain, update `Cargo.toml` or middleware to allow your GitHub Pages domain specifically.

---

## Free Tier Limits
| Platform | Requests/Month | Sleep After Inactivity |
|----------|----------------|------------------------|
| Render   | Unlimited      | 15 min (spins up in ~30s) |
| Railway  | 500 hours/mo   | None                   |
| Fly.io   | 3 shared-CPU   | None                   |

**Recommendation**: Render is easiest for this stack (auto-detects Docker + PostgreSQL).