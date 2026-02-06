# Valentine's Day Page 💕

A beautiful, interactive Valentine's Day invitation page with a playful "No" button that moves away when you try to click it!

## Features

- 💖 Beautiful gradient background
- 🎯 Interactive "No" button that moves away when you try to click it
- ✅ "Yes" button that reveals a cute success message
- 💕 Animated hearts and smooth transitions
- 📱 Fully responsive design

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

### Method 1: Deploy via GitHub (Recommended)

1. **Initialize Git and push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/IamGeet/vk.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "Add New Project"
   - Import your `vk` repository
   - Vercel will automatically detect Next.js
   - Click "Deploy"
   - Your site will be live in minutes! 🎉

### Method 2: Deploy via Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Login to your Vercel account
   - Link to existing project or create new one
   - Confirm settings (Vercel auto-detects Next.js)

3. **For production deployment:**
   ```bash
   vercel --prod
   ```

### After Deployment

- Your site will have a URL like: `https://vk-xxxxx.vercel.app`
- You can add a custom domain in Vercel dashboard
- Every push to `main` branch will auto-deploy
- Preview deployments are created for pull requests

## Customization

You can customize the messages, colors, and animations in:
- `app/page.tsx` - Main component logic
- `app/page.module.css` - Styling and animations

Enjoy! 💝
