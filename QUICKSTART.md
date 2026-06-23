# 🚀 Quick Start Guide

## Get Your Portfolio Running in 5 Minutes!

### Option 1: Automated Setup (Recommended)

```bash
cd /Users/poojami/Desktop/Projects/portfolios/got-portfolio
./setup.sh
```

The script will:
- ✅ Check Node.js installation
- ✅ Install all dependencies
- ✅ Start the development server
- ✅ Open your browser automatically

### Option 2: Manual Setup

```bash
# 1. Navigate to project
cd /Users/poojami/Desktop/Projects/portfolios/got-portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Your portfolio will be live at: **http://localhost:3000**

---

## 🎯 What to Do Next

### Step 1: Personalize Content (5 min)
Open `src/App.jsx` and update:
- Your name and title
- Your bio
- Your skills
- Your experience
- Your projects

### Step 2: Customize Colors (2 min)
Open `tailwind.config.js` and change colors to match your brand.

### Step 3: Add Your Photo (1 min)
Replace the crown emoji with your actual photo in the About section.

### Step 4: Update Links (2 min)
Add your actual email, LinkedIn, GitHub, and project links.

### Step 5: Test Everything (5 min)
Click through all sections and make sure everything works!

---

## 📝 Essential Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Deployment
npm run deploy       # Deploy to GitHub Pages
```

---

## 🎨 Quick Customization Tips

### Change Main Color
```js
// tailwind.config.js
'got-gold': '#YOUR_COLOR',
```

### Change Font
```html
<!-- index.html -->
<link href="https://fonts.googleapis.com/css2?family=YourFont"/>
```

### Adjust 3D Performance
```jsx
// Reduce particles for better performance
<Sparkles count={30} /> // Instead of 100
```

---

## 🐛 Common Issues

**Port already in use?**
```bash
npm run dev -- --port 3001
```

**Modules not found?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Slow loading?**
- Reduce particle counts in scene files
- Disable bloom effects temporarily

---

## 📚 Documentation

- **Full Setup Guide:** `SETUP_GUIDE.md`
- **Customization Guide:** `CUSTOMIZATION.md`
- **Project Overview:** `PROJECT_OVERVIEW.md`
- **Main README:** `README.md`

---

## 🆘 Need Help?

1. Check the documentation files above
2. Look at browser console for errors
3. Verify Node.js version (v16+)
4. Make sure all files are in place

---

## ⚔️ You're Ready!

Once your dev server starts:
1. Browse all sections
2. Test on mobile (Chrome DevTools)
3. Make it yours!

**May your code compile and your deploys succeed!**

🐉 Winter Is Coming... Start Coding! 🐉
