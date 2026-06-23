# 🏰 Game of Thrones 3D Portfolio - Setup Guide

## Welcome to Your Medieval Digital Kingdom! ⚔️

This guide will help you set up your cinematic 3D portfolio website.

## 📋 Prerequisites

Before you begin, ensure you have:
- ✅ **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- ✅ **Git** - [Download here](https://git-scm.com/)
- ✅ A code editor (VS Code recommended)
- ✅ Modern web browser (Chrome recommended)

## 🚀 Step-by-Step Installation

### Step 1: Verify Node.js Installation

Open your terminal and run:

```bash
node --version
npm --version
```

You should see version numbers. If not, install Node.js first.

### Step 2: Navigate to Project Directory

```bash
cd /Users/poojami/Desktop/Projects/portfolios/got-portfolio
```

### Step 3: Install Dependencies

```bash
npm install
```

This will install all required packages (~500MB). It may take 2-5 minutes.

### Step 4: Start Development Server

```bash
npm run dev
```

Your portfolio will open at: `http://localhost:3000`

## 🎨 Personalization Checklist

### 1. Update Personal Information

**File: `src/App.jsx`**

Find and replace:
- [ ] Your name (search "POOJA MISHRA")
- [ ] Your title (search "Software Engineer & DevOps Warrior")
- [ ] Your tagline
- [ ] Skills list
- [ ] Work experience
- [ ] Project details
- [ ] Contact information

### 2. Customize Colors

**File: `tailwind.config.js`**

Change the color scheme to match your brand:
```js
'got-gold': '#d4af37',    // Your primary color
'got-bronze': '#8B6914',  // Your secondary color
```

### 3. Add Your Photo/Avatar

Replace the crown emoji (👑) in `AboutContent` with your photo:
```jsx
<div className="portrait-placeholder">
  <img src="/path/to/your/photo.jpg" alt="Your Name" />
</div>
```

### 4. Update Projects

**File: `src/App.jsx` - `ProjectsContent`**

Replace project details with your actual projects:
- Project names
- Descriptions
- Technologies used
- GitHub links
- Live demo links

### 5. Social Media Links

**File: `src/App.jsx` - `ContactContent`**

Update:
- Email address
- LinkedIn URL
- GitHub URL
- Twitter/other social media

## 🎵 Optional: Add Background Music

1. Find a medieval/fantasy soundtrack (royalty-free)
2. Convert to MP3
3. Place in `public/audio/got-theme.mp3`
4. Music will auto-play when user clicks audio button

**Recommended sources:**
- YouTube Audio Library
- Free Music Archive
- Incompetech

## 📦 Building for Production

When you're ready to deploy:

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy automatically

### Option 2: Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop `dist` folder or connect GitHub

### Option 3: GitHub Pages

```bash
npm run deploy
```

**Note**: Update `base` in `vite.config.js`:
```js
base: '/your-repo-name/'
```

## 🔧 Customization Tips

### Change Loading Screen

**File: `src/components/LoadingScreen.jsx`**

Modify:
- Loading messages
- Sword icon
- Progress bar style

### Modify 3D Scenes

Each scene file in `src/scenes/` controls a section:

- `HeroScene.jsx` - Landing page with sword
- `SkillsScene.jsx` - Skills with rotating emblems
- `ProjectsScene.jsx` - Project portals
- etc.

**Tip**: Start with changing colors and lighting before modifying 3D objects.

### Adjust Performance

If running slow, edit scene files:

```jsx
// Reduce particle count
<Sparkles count={50} />  // Change from 100

// Disable post-processing
// Comment out <EffectComposer>
```

## 🐛 Common Issues & Solutions

### Issue: "Module not found"
**Solution**: 
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 3000 already in use
**Solution**:
```bash
npm run dev -- --port 3001
```

### Issue: 3D scene not rendering
**Solution**: 
- Check browser console for errors
- Ensure WebGL is enabled
- Try Chrome browser

### Issue: Slow performance
**Solution**:
- Reduce particle counts
- Disable bloom effects
- Lower model complexity

## 📚 Learning Resources

### Three.js & R3F
- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber)
- [Three.js Journey](https://threejs-journey.com/)
- [Drei Components](https://github.com/pmndrs/drei)

### Animations
- [GSAP Docs](https://greensock.com/docs/)
- [Framer Motion](https://www.framer.com/motion/)

## 🎯 Next Steps

1. **Install dependencies** - `npm install`
2. **Start dev server** - `npm run dev`
3. **Customize content** - Update your info
4. **Test thoroughly** - Check all sections
5. **Build for production** - `npm run build`
6. **Deploy** - Choose platform and deploy
7. **Share your realm!** - Show the world

## 💡 Pro Tips

1. **Optimize images** - Use WebP format, compress files
2. **Add analytics** - Track visitors with Google Analytics
3. **SEO optimization** - Update meta tags in `index.html`
4. **Mobile first** - Test on various devices
5. **Accessibility** - Add alt texts, ARIA labels

## 🆘 Need Help?

If you encounter issues:

1. Check the README.md
2. Look at browser console errors
3. Verify all dependencies are installed
4. Make sure Node.js version is correct
5. Check GitHub issues for similar problems

## ⚔️ May Your Code Compile and Your Deploys Succeed!

Remember: "In the game of code, you either deploy or you debug. There is no middle ground."

---

**House Mishra - Where Code and Creativity Meet**

🐉 Winter Is Coming... Deploy Before It Does! 🐉
