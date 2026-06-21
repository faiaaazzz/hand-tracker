# 🚀 Project Prototype 1.341.26 - Deployment & Hosting Guide

This interactive particle simulation leverages MediaPipe Hand Landmark Tracking to trigger fluid particle swarms and custom text/holograph morphs based on hand gestures. 

The application is completely **frontend-only** (HTML, CSS, JS) and utilizes CDNs for high-performance dependency loading, meaning it can be hosted **100% free** on any static web provider.

---

## 🔒 Crucial Hosting Requirement: HTTPS

> [!IMPORTANT]
> **Webcam tracking requires a Secure Context (HTTPS) in modern web browsers.**
> - Local testing works out-of-the-box on `localhost` or `127.0.0.1` because browsers treat them as secure by default.
> - **Public sharing requires HTTPS.** If you deploy the app to a custom domain or hosting provider, ensure HTTPS is enabled (all options below enable HTTPS automatically). If served over HTTP publicly, camera tracking will fail to initialize.

---

## 💻 1. How to Run Locally

If you want to run the project locally on your machine, you can use any static web server:

### Option A: Using VS Code Live Server (Easiest)
1. Open the project folder in VS Code.
2. Click **Go Live** in the bottom-right status bar (requires the "Live Server" extension).
3. The app will open at `http://127.0.0.1:5500/index.html`.

### Option B: Using Node.js / npx
If you have Node.js installed, run this command in your project directory:
```bash
npx serve
```
This will spin up a local server at `http://localhost:3000` (or another port listed in your terminal).

---

## 🐙 2. How to Upload to GitHub

Before deploying to the hosting providers, upload your code to a GitHub repository:

1. **Log in** to your [GitHub Account](https://github.com).
2. Create a new repository:
   - Click the **"+"** icon in the top-right and select **New repository**.
   - Name it `gesture-particles`.
   - Keep it **Public** (required for free GitHub Pages hosting).
   - Leave "Add a README" unchecked, then click **Create repository**.
3. Open your terminal in the local project directory and execute:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of gesture project prototype"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/gesture-particles.git
   git push -u origin main
   ```
   *(Be sure to replace `YOUR_GITHUB_USERNAME` with your actual GitHub username).*

---

## 🌐 3. Deployment Options (Free & Instant)

Choose any of the following platforms to deploy your application. They all provide free subdomains and automatically configure HTTPS.

### 📄 Option A: GitHub Pages (Recommended for simplicity)
GitHub Pages hosts directly from your repository:
1. Go to your repository page on GitHub.
2. Click the **Settings** tab at the top.
3. In the left sidebar, click **Pages** (under the "Code and automation" section).
4. Under **Build and deployment**:
   - Source: Set to **Deploy from a branch**.
   - Branch: Choose **`main`** and the folder **`/ (root)`**.
   - Click **Save**.
5. Wait 1–2 minutes. Refresh the page to see your live public URL displayed at the top of the section (e.g., `https://username.github.io/gesture-particles/`).

---

### ⚡ Option B: Netlify (Drag & Drop or Git Sync)
Netlify is extremely fast and requires zero command-line configuration:

#### Method 1: Instant Drag & Drop (No Git required)
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop your local project folder (containing `index.html`, `style.css`, and `script.js`) into the upload area.
3. Your site will deploy instantly! You can go to **Site settings** to customize the domain name.

#### Method 2: Git Continuous Deployment
1. Log in to [Netlify](https://app.netlify.com).
2. Click **Add new site** ➔ **Import an existing project**.
3. Select **GitHub** and authorize Netlify.
4. Select your `gesture-particles` repository.
5. Leave the build settings blank (since the project is vanilla HTML/CSS/JS with no build steps).
6. Click **Deploy site**. Any future changes pushed to GitHub will auto-update your live link!

---

### ▲ Option C: Vercel (Git Sync)
Vercel is an industry-standard hosting platform with excellent speeds:

1. Log in to [Vercel](https://vercel.com).
2. Click **Add New** ➔ **Project**.
3. Import your `gesture-particles` repository from GitHub.
4. Vercel will automatically detect it as a static project. Leave all Build & Development settings at default.
5. Click **Deploy**.
6. Once complete, you will get a permanent public HTTPS URL (e.g., `https://gesture-particles.vercel.app`).

---

## 🛠️ File Structure
To keep hosting simple, the project structure is flat and minimal:
```text
├── index.html       # Structural layouts & CDN dependencies
├── style.css        # Minimal matte theme, animations, and typography
├── script.js        # MediaPipe logic, swarming math, and rendering
└── README.md        # Deployment instructions
```
