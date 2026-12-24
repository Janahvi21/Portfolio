# GitHub & Vercel Deployment Guide

This portfolio is a plain static website (HTML, CSS, Vanilla JavaScript) designed to deploy directly to **Vercel** with zero build step.

## 1. Create a GitHub Repository

1. Sign in to [GitHub](https://github.com).
2. Click **New repository**.
3. Name it (for example: `janahvi-portfolio`).
4. Choose **Public** (or Private) and leave README / `.gitignore` unchecked so your local folder pushes cleanly.
5. Click **Create repository**.

## 2. Initialize Git Locally

Open PowerShell in `d:\a-portfolio` and run:

```powershell
git init
git branch -M main
```

## 3. Add and Commit Files

Check that your resume PDF (once ready) is placed at `assets/resume.pdf`, then run:

```powershell
git status
git add .
git commit -m "Initial portfolio release"
```

## 4. Push Code to GitHub

Replace `<YOUR_REPO_URL>` with your GitHub repository URL:

```powershell
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

## 5. Import the Repository into Vercel

1. Go to [Vercel](https://vercel.com) and sign in with GitHub.
2. Click **Add New...** → **Project**.
3. Select your `janahvi-portfolio` repository and click **Import**.

## 6. Configure Deployment Settings

Use these exact settings for static HTML hosting:

- **Production Branch:** `main`
- **Framework Preset:** `Other`
- **Root Directory:** `./` (project root)
- **Build Command:** *(leave empty)*
- **Output Directory:** `.` (project root)
- **Install Command:** *(leave empty)*

## 7. Deploy the Website

Click **Deploy**. Vercel will upload your static assets and deploy them to its global CDN with automatic HTTPS.

## 8. Obtain the Live URL

Once deployment finishes, copy the assigned `https://...vercel.app` URL from the Vercel project dashboard. Add it to your `README.md`, LinkedIn profile, and GitHub profile bio.

## 9. Test Public Accessibility

Open the live URL on desktop and mobile (incognito window recommended) and verify:

- HTTPS padlock is active with no mixed-content warnings
- Profile photo (`images/profile.jpg`) loads cleanly
- Navigation links, theme toggle, and mobile hamburger menu work
- GitHub, LinkedIn, `mailto:`, `tel:`, and live demo links open correctly
- Resume download works after uploading `assets/resume.pdf`
- No JavaScript errors appear in DevTools Console

## 10. Updating & Redeploying Changes

Every push to `main` automatically triggers a fresh Vercel deployment:

```powershell
git add .
git commit -m "Update portfolio content"
git push
```

Vercel will rebuild/redeploy within seconds.
