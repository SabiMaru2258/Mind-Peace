# Deployment Guide - GitHub Pages

## ✅ Static Deployment (GitHub Pages Compatible)

This app has been configured for **static export** and can be deployed to GitHub Pages!

### Features:
- ✅ Works on GitHub Pages (fully static)
- ✅ No server required
- ✅ Uses localStorage for data (persists in browser)
- ✅ Mock AI responses (no OpenAI API needed)
- ✅ All functionality works client-side

### Quick Deploy to GitHub Pages:

1. **Push your code to GitHub**

2. **Enable GitHub Pages:**
   - Go to your repository Settings
   - Scroll to "Pages" section
   - Under "Source", select "GitHub Actions"

3. **The workflow will automatically:**
   - Build the static site
   - Deploy to GitHub Pages
   - Your site will be available at `https://yourusername.github.io/repository-name/`

### Manual Build (Optional):

If you want to test the build locally:

```bash
npm run build
```

The static files will be in the `out/` directory.

### Important Notes:

- **Data Storage**: All data is stored in browser localStorage (per device/browser)
- **No Database**: No PostgreSQL needed - everything is client-side
- **Mock AI**: Chat responses are simulated (no OpenAI API key needed)
- **No API Routes**: All functionality works client-side

### Alternative: Deploy to Vercel (For Full Features)

If you want the full version with database and real OpenAI:
- See the main README.md for Vercel deployment
- Requires PostgreSQL database
- Requires OpenAI API key

---

**GitHub Pages deployment is ready to go!** Just push to GitHub and enable Pages. 🚀
