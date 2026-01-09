# Quick Deploy to Vercel

## 🚀 Fastest Way (5 minutes)

### 1. Push to GitHub
```bash
cd web
git add .
git commit -m "Ready for Vercel"
git push origin main
```

### 2. Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. **Important**: Set Root Directory to `web` (if repo has both frontend/backend)
5. Click **"Deploy"**

### 3. Set Environment Variable
After first deployment:
1. Go to **Settings** → **Environment Variables**
2. Add:
   - **Key**: `VITE_SERVER_URL`
   - **Value**: `https://your-backend.onrender.com` (your Render.io backend URL)
3. **Redeploy** (or wait for auto-deploy)

### 4. Update Backend CORS
In your Render.io backend, update `src/api/main.py`:

```python
allow_origins=[
    "https://your-app.vercel.app",  # Your Vercel URL
    "http://localhost:5173",        # Local dev
]
```

## ✅ Done!

Your app is live at: `https://your-project.vercel.app`

---

**Need more details?** See `DEPLOY_VERCEL.md` for full guide.
