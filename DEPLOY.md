# Deploy to Vercel

## Quick Deploy

1. **Push to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Portfolio ready for deployment"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click **Add New** → **Project**
   - Import your GitHub repository
   - Vercel auto-detects Next.js — no config needed
   - Click **Deploy**

3. **Custom domain** (optional): In Project Settings → Domains, add your domain.

## Build & Run Locally

```bash
npm install
npm run build
npm start
```

## Mobile & Desktop

- Responsive layout: 1 column on mobile, multi-column on desktop
- Touch-friendly navigation with hamburger menu on small screens
- Slim scrollbar styling
- 3D molecules use `powerPreference: "low-power"` for better mobile performance
