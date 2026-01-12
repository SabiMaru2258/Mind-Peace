# Git Setup & Deployment Commands

## Initial Setup (First Time Only)

If you haven't initialized git yet:

```bash
git init
git add .
git commit -m "Initial commit - MindPeace prototype"
```

## Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the "+" icon (top right) → "New repository"
3. Name it (e.g., "Mind-Peace" or "mindpeace")
4. **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

## Connect and Push to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add your GitHub repository as remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Example:**
If your GitHub username is `sabimaru2258` and repo is `Mind-Peace`:
```bash
git remote add origin https://github.com/sabimaru2258/Mind-Peace.git
git branch -M main
git push -u origin main
```

## Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" (top menu)
3. Scroll to "Pages" (left sidebar)
4. Under "Source", select **"GitHub Actions"**
5. That's it! The workflow will automatically build and deploy

## Future Updates

After making changes, use:

```bash
git add .
git commit -m "Your commit message"
git push
```

The GitHub Actions workflow will automatically rebuild and redeploy!

