# Deploying Smart Seva Web Frontend to Vercel

This guide will walk you through deploying your React + Vite frontend to Vercel.

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com) (free tier available)
2. **GitHub Repository**: Your code should be in a GitHub repository
3. **Backend Deployed**: Your backend API should be deployed (e.g., on Render.io)

## Step-by-Step Deployment Guide

### Method 1: Deploy via Vercel Dashboard (Recommended)

#### Step 1: Prepare Your Repository

1. **Ensure your code is pushed to GitHub**:
   ```bash
   cd web
   git add .
   git commit -m "Prepare for Vercel deployment"
   git push origin main
   ```

2. **Verify these files exist**:
   - `package.json`
   - `vite.config.js`
   - `vercel.json` (optional, but helpful)

#### Step 2: Import Project to Vercel

1. **Log in to Vercel**: Go to [vercel.com](https://vercel.com) and sign in

2. **Import Repository**:
   - Click "Add New..." → "Project"
   - Connect your GitHub account (if not already connected)
   - Select your repository (`smart_seva_frontend` or your repo name)
   - Click "Import"

#### Step 3: Configure Project Settings

Vercel should auto-detect Vite, but verify these settings:

- **Framework Preset**: Vite (should be auto-detected)
- **Root Directory**: `web` (if your repo contains both frontend and backend)
- **Build Command**: `npm run build` (default)
- **Output Directory**: `dist` (default for Vite)
- **Install Command**: `npm install` (default)

#### Step 4: Set Environment Variables

**Important**: Set the backend API URL so your frontend can connect to it.

1. In the project settings, go to **Environment Variables**
2. Add the following:

   ```
   Key: VITE_SERVER_URL
   Value: https://your-backend-service.onrender.com
   ```

   Replace `your-backend-service.onrender.com` with your actual Render.io backend URL.

   **For different environments**:
   - **Production**: Your Render.io backend URL
   - **Preview**: Can use the same or a staging backend URL
   - **Development**: `http://localhost:8000` (for local development)

#### Step 5: Deploy

1. Click **"Deploy"**
2. Wait for the build to complete (usually 1-2 minutes)
3. Your app will be live at: `https://your-project-name.vercel.app`

### Method 2: Deploy via Vercel CLI

#### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

#### Step 2: Login to Vercel

```bash
vercel login
```

#### Step 3: Navigate to Web Directory

```bash
cd web
```

#### Step 4: Deploy

```bash
# First deployment (will ask questions)
vercel

# Production deployment
vercel --prod
```

#### Step 5: Set Environment Variables

```bash
vercel env add VITE_SERVER_URL
# Enter your backend URL when prompted
# Select environments: Production, Preview, Development
```

## Environment Variables

### Required

- **`VITE_SERVER_URL`**: Your backend API URL
  - Production: `https://your-backend.onrender.com`
  - Development: `http://localhost:8000`

### Example

```bash
# Production
VITE_SERVER_URL=https://smart-seva-api.onrender.com

# Development (local)
VITE_SERVER_URL=http://localhost:8000
```

## Post-Deployment

### 1. Update CORS on Backend

Make sure your backend (Render.io) allows requests from your Vercel domain:

In `server/src/api/main.py`, update CORS origins:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://your-app.vercel.app",
        "http://localhost:5173",  # Vite dev server
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

Or for development, you can temporarily use:
```python
allow_origins=["*"]  # Not recommended for production
```

### 2. Test Your Deployment

1. Visit your Vercel URL: `https://your-app.vercel.app`
2. Test file upload functionality
3. Check browser console for any errors
4. Verify API calls are going to the correct backend URL

### 3. Set Up Custom Domain (Optional)

1. Go to your project → **Settings** → **Domains**
2. Add your custom domain
3. Follow DNS configuration instructions

## Troubleshooting

### Issue: Build Fails

**Error**: `Module not found` or build errors
- **Solution**: 
  - Check `package.json` has all dependencies
  - Run `npm install` locally to verify
  - Check build logs in Vercel dashboard

### Issue: API Calls Fail (CORS Error)

**Error**: `CORS policy: No 'Access-Control-Allow-Origin' header`
- **Solution**: 
  - Update backend CORS settings to include your Vercel domain
  - Check `VITE_SERVER_URL` environment variable is set correctly

### Issue: 404 on Page Refresh

**Error**: Page not found when refreshing routes
- **Solution**: 
  - Ensure `vercel.json` has the rewrite rule (already included)
  - Vercel should handle SPA routing automatically

### Issue: Environment Variables Not Working

**Error**: `VITE_SERVER_URL` is undefined
- **Solution**:
  - Ensure variable name starts with `VITE_` (required for Vite)
  - Redeploy after adding environment variables
  - Check variable is set for correct environment (Production/Preview)

### Issue: Backend URL Not Updating

**Error**: Still connecting to localhost
- **Solution**:
  - Clear browser cache
  - Hard refresh (Cmd+Shift+R / Ctrl+Shift+R)
  - Verify environment variable is set in Vercel dashboard
  - Redeploy the application

## Updating Your Deployment

### Automatic Deployments

Vercel automatically deploys when you push to:
- **`main` branch**: Production
- **Other branches**: Preview deployments

### Manual Deployment

```bash
cd web
vercel --prod
```

## Project Structure

```
web/
├── vercel.json          # Vercel configuration
├── .vercelignore        # Files to ignore
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── index.html           # HTML entry point
└── src/
    ├── main.jsx         # React entry point
    ├── App.jsx          # Main app component
    ├── lib/
    │   ├── config.js    # Backend URL config
    │   └── api.js       # API functions
    └── ...
```

## Cost

- **Free Tier**: 
  - Unlimited deployments
  - 100GB bandwidth/month
  - Perfect for most projects

- **Pro Tier** ($20/month):
  - More bandwidth
  - Team collaboration
  - Advanced analytics

## Next Steps

1. ✅ Deploy frontend to Vercel
2. ✅ Deploy backend to Render.io
3. ✅ Configure CORS on backend
4. ✅ Set environment variables
5. ✅ Test end-to-end functionality
6. ✅ Set up custom domain (optional)

## Support

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Vite Docs**: [vitejs.dev](https://vitejs.dev)
- **React Router**: [reactrouter.com](https://reactrouter.com)

---

**Note**: Remember to keep your backend URL updated in environment variables if you change your backend deployment.
