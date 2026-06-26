# House Mishra — MLOps Portfolio

*"Code is Coming"*

Game of Thrones–themed portfolio for **Pooja Mishra** — MLOps & Platform Engineer. Content-first layout with a subtle starfield background; medieval styling without heavy 3D distractions.

## Highlights

- **MLOps & LLMaaS** — Llama, Granite embeddings, KubeRay, NVIDIA NIM, RayServe
- **Platform engineering** — GPUaaS, FMS, MCMP, Knative, Kafka, Argo Workflows
- **Recent work** — Finance RAG pipeline, GPU cluster model deployments, S3 data gateway

## Quick Start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build → dist/
npm run preview  # preview production build
```

## Deploy to Vercel (recommended)

1. Push this repo to GitHub (`mishraa-pooja/Portfolio`)
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repository
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy — no environment variables required

`vercel.json` is included for SPA routing.

## Deploy to GitHub Pages

1. In `vite.config.js`, set `base: '/Portfolio/'` (repo name)
2. Run `npm run deploy` (uses `gh-pages` to publish `dist/`)

## Tech Stack

- React 18 + Vite 5
- Three.js (lightweight ambient background only)
- Tailwind CSS · Framer Motion

---

**Pooja Mishra** · [GitHub](https://github.com/mishraa-pooja) · [LinkedIn](https://linkedin.com/in/poojamishra) · [Email](mailto:poojaaa.mishraa@gmail.com)
