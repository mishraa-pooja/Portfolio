# 🎨 Customization Guide

Complete guide to personalizing your Game of Thrones 3D Portfolio

## 📝 Content Customization

### 1. Hero Section (Landing Page)

**File:** `src/App.jsx` → `HeroContent` component

```jsx
<h1 className="text-7xl...">
  YOUR NAME HERE
</h1>
<p className="text-2xl...">
  Your Title & Description
</p>
<div className="text-xl...">
  "Your personal motto or tagline"
</div>
```

### 2. About Section

**File:** `src/App.jsx` → `AboutContent` component

- Update the biography text
- Change the profile picture
- Modify the skill badges

```jsx
<p className="text-lg...">
  Write your professional story here...
  Include your journey, expertise, and passion.
</p>
```

### 3. Skills Section

**File:** `src/App.jsx` → `SkillsContent` component

Update the skills object:

```jsx
const skills = {
  frontend: [
    { name: 'Your Skill', level: 85, icon: '🎨' },
    // Add more skills
  ],
  backend: [...],
  devops: [...]
}
```

**Skill Levels Guide:**
- 90-100: Expert level
- 75-89: Advanced
- 60-74: Intermediate
- Below 60: Beginner

### 4. Experience Section

**File:** `src/App.jsx` → `ExperienceContent` component

```jsx
const experiences = [
  {
    title: 'Your Job Title',
    company: 'Company Name',
    period: 'Start Year - End Year',
    description: 'What you did in this role',
    achievements: [
      'Achievement 1',
      'Achievement 2',
      'Achievement 3'
    ]
  },
  // Add more experiences
]
```

### 5. Projects Section

**File:** `src/App.jsx` → `ProjectsContent` component

```jsx
const projects = [
  {
    title: 'Project Name',
    sigil: '🚀', // Choose an emoji
    description: 'Brief project description',
    tech: ['Tech1', 'Tech2', 'Tech3'],
    github: 'https://github.com/username/repo',
    demo: 'https://your-demo-link.com'
  },
  // Add more projects
]
```

### 6. Contact Section

**File:** `src/App.jsx` → `ContactContent` component

Update contact methods:

```jsx
{ icon: '📧', title: 'Email', value: 'your.email@domain.com' },
{ icon: '💼', title: 'LinkedIn', value: 'linkedin.com/in/yourusername' },
{ icon: '⚔️', title: 'GitHub', value: 'github.com/yourusername' }
```

## 🎨 Visual Customization

### Colors

**File:** `tailwind.config.js`

```js
colors: {
  'got-black': '#0a0a0a',     // Background
  'got-gold': '#d4af37',      // Primary accent
  'got-bronze': '#8B6914',    // Secondary accent
  'got-red': '#8B0000',       // Danger/highlight
  'got-blue': '#1a2f4a',      // Cool accent
  'got-mist': '#2d3436'       // Muted accent
}
```

**Color Scheme Presets:**

**Royal Purple Theme:**
```js
'primary': '#6b46c1',
'secondary': '#805ad5',
'accent': '#d4af37'
```

**Dragon Fire Theme:**
```js
'primary': '#dc2626',
'secondary': '#f97316',
'accent': '#fbbf24'
```

**Night's Watch Theme:**
```js
'primary': '#1e293b',
'secondary': '#475569',
'accent': '#e5e7eb'
```

### Fonts

**File:** `index.html` and `tailwind.config.js`

Change Google Fonts:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet">
```

Update Tailwind config:
```js
fontFamily: {
  'heading': ['Your Heading Font', 'serif'],
  'body': ['Your Body Font', 'serif']
}
```

**Font Recommendations:**
- **Medieval**: Cinzel, IM Fell, Crimson Text
- **Modern**: Inter, Poppins, Raleway
- **Elegant**: Playfair Display, Cormorant, Lora

### House Banner

**File:** `src/components/Navigation.jsx`

```jsx
<div className="p-8 border-b border-got-gold text-center">
  <div className="text-6xl mb-4">⚔️</div> {/* Change emoji */}
  <h1 className="text-2xl...">HOUSE [YOUR NAME]</h1>
  <p className="text-sm...">"Your House Words"</p>
</div>
```

**House Words Ideas:**
- "Innovation Through Code"
- "Build, Deploy, Conquer"
- "From Bugs to Features"
- "Code Never Dies"

## 🎭 3D Scene Customization

### Lighting

**File:** Any scene file (e.g., `src/scenes/HeroScene.jsx`)

```jsx
<ambientLight intensity={0.3} />  {/* Global lighting */}
<pointLight 
  position={[10, 10, 10]} 
  intensity={1} 
  color="#d4af37"  {/* Change color */}
/>
<spotLight
  position={[0, 20, 0]}
  angle={0.3}  {/* Beam width */}
  intensity={2}  {/* Brightness */}
  color="#d4af37"
/>
```

### Camera Settings

**File:** `src/utils/animations.js`

```js
export const cameraSettings = {
  hero: { 
    position: [0, 0, 5],  // [x, y, z]
    fov: 75  // Field of view (higher = wider)
  },
  // Adjust for each scene
}
```

### Particle Effects

**File:** `src/components/ParticleSystem.jsx`

```js
// In useEffect, change:
const particleCount = 50  // Number of particles
const animationDuration = 8  // Speed (seconds)
```

**For Embers:**
```jsx
<ParticleSystem type="embers" count={30} color="#ff6b00" />
```

**For Snow:**
```jsx
<ParticleSystem type="snow" count={50} />
```

### 3D Object Colors

**File:** Scene files

```jsx
<meshStandardMaterial
  color="#d4af37"       // Base color
  metalness={0.8}       // 0-1, how metallic
  roughness={0.2}       // 0-1, how rough
  emissive="#d4af37"    // Glow color
  emissiveIntensity={0.5}  // Glow strength
/>
```

## 🎬 Animation Customization

### Floating Objects

**File:** Any scene with `<Float>` component

```jsx
<Float
  speed={2}              // Rotation speed
  rotationIntensity={0.5}  // How much it rotates
  floatIntensity={1}       // Up/down movement
>
  {/* Your 3D object */}
</Float>
```

### Loading Screen

**File:** `src/components/LoadingScreen.jsx`

```jsx
// Change the icon
<motion.div className="text-9xl text-got-gold">
  ⚔️  {/* Replace with your icon */}
</motion.div>

// Change the text
<h1 className="text-5xl...">
  YOUR LOADING MESSAGE
</h1>
```

### Hover Effects

**File:** `src/index.css`

```css
.rune-card:hover {
  transform: scale(1.1);  /* Size increase */
  filter: drop-shadow(0 0 20px rgba(212, 175, 55, 0.8));
}
```

## 📱 Mobile Customization

### Responsive Breakpoints

**File:** `tailwind.config.js`

```js
screens: {
  'sm': '640px',
  'md': '768px',
  'lg': '1024px',
  'xl': '1280px',
  '2xl': '1536px',
}
```

### Mobile-Specific Styles

Use Tailwind responsive prefixes:

```jsx
<h1 className="text-4xl md:text-7xl">
  {/* 4xl on mobile, 7xl on desktop */}
</h1>
```

## 🔊 Audio Customization

### Add Background Music

1. Place audio file: `public/audio/got-theme.mp3`
2. Update volume in `src/hooks/useAudioManager.jsx`:

```js
audioRef.current.volume = 0.3  // 0.0 to 1.0
audioRef.current.loop = true   // Loop or not
```

### Audio Formats

Supported formats:
- MP3 (best compatibility)
- OGG
- WAV

## 🎯 Performance Optimization

### Reduce Particle Count

```jsx
// Mobile detection and adjustment
const particleCount = window.innerWidth < 768 ? 20 : 50
```

### Lazy Load 3D Models

```jsx
import { Suspense } from 'react'

<Suspense fallback={<LoadingSpinner />}>
  <Heavy3DModel />
</Suspense>
```

### Optimize Images

1. Use WebP format
2. Compress with tools like TinyPNG
3. Use appropriate sizes

## 🎨 Advanced Customization

### Add Custom 3D Models

1. Create model in Blender
2. Export as GLTF/GLB
3. Place in `public/models/`
4. Load with `useGLTF`:

```jsx
import { useGLTF } from '@react-three/drei'

function MyModel() {
  const { scene } = useGLTF('/models/my-model.glb')
  return <primitive object={scene} />
}
```

### Custom Post-Processing

**File:** Scene files

```jsx
<EffectComposer>
  <Bloom 
    intensity={1.5}
    luminanceThreshold={0.2}
    luminanceSmoothing={0.9}
  />
  <DepthOfField 
    focusDistance={0.01}
    focalLength={0.02}
    bokehScale={3}
  />
  <ChromaticAberration offset={[0.001, 0.001]} />
</EffectComposer>
```

### Custom Shaders

For advanced users, create custom materials:

```jsx
const customShader = {
  uniforms: {
    time: { value: 0 }
  },
  vertexShader: `...`,
  fragmentShader: `...`
}
```

## 💡 Quick Tips

1. **Test changes incrementally** - Change one thing at a time
2. **Use browser DevTools** - Inspect and debug live
3. **Check mobile view** - Use Chrome DevTools device toolbar
4. **Optimize before deploy** - Run `npm run build` to check bundle size
5. **Keep backups** - Use Git to version control your changes

## 🆘 Troubleshooting

**Scene not rendering?**
- Check browser console for Three.js errors
- Verify lighting is present
- Check camera position

**Colors not applying?**
- Run `npm run dev` to rebuild Tailwind
- Check class names are correct

**Slow performance?**
- Reduce particle counts
- Simplify 3D models
- Disable post-processing

---

**Need inspiration?** Check out:
- [Awwwards](https://www.awwwards.com/)
- [Three.js Examples](https://threejs.org/examples/)
- [Dribbble](https://dribbble.com/)

⚔️ **May Your Customizations Be Ever In Your Favor!** ⚔️
