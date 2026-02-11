# GitHub Repository Setup Instructions

Since the GitHub CLI is not installed, please follow these manual steps to create and push your repository:

## Step 1: Create Repository on GitHub

1. Go to https://github.com/new
2. Fill in the repository details:
   - **Repository name**: `sa-coffee-mobile-app`
   - **Description**: `Mobile e-commerce app for South African Coffee Store with Linear design language`
   - **Visibility**: Public
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
3. Click "Create repository"

## Step 2: Push Your Code

After creating the repository, GitHub will show you commands. Use these:

```bash
cd /Users/timomeyvisch/Downloads/stitch_vrt_max_landing_page_linear_style

# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/sa-coffee-mobile-app.git

# Push your code
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 3: Enable GitHub Pages (Optional)

To host your app for free on GitHub Pages:

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll to "Pages" in the left sidebar
4. Under "Source", select "main" branch
5. Click "Save"
6. Your app will be live at: `https://YOUR_USERNAME.github.io/sa-coffee-mobile-app/`

## Alternative: Use Git Commands

If you prefer, you can also:

```bash
# If you want to rename the directory first
mv /Users/timomeyvisch/Downloads/stitch_vrt_max_landing_page_linear_style ~/sa-coffee-mobile-app
cd ~/sa-coffee-mobile-app

# Then follow Step 2 above
```

---

## Quick Test Locally

The app is currently running at: http://localhost:8080

Open this in your browser (especially on mobile or in mobile view) to test the app before pushing to GitHub.
