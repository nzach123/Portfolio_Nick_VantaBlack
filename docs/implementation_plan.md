# Implementation Plan

## Goal
Build a high-performance portfolio showcasing corporate content transformation expertise. React + R3F + Vite with WebGL metaball shader.

**Value Prop:** *"I transform corporate complexity into content that connects — inside and out, and cuts through the noise."*

---

## User Review Required

> [!IMPORTANT]
> **Senior Review Findings Incorporated:** 7 issues identified and addressed in this plan (context loss, reduced motion, lazy loading, mobile detection).

---

## Proposed Changes

### Phase 1: Project Foundation

#### [NEW] Initialize Vite + React
```bash
npx -y create-vite@latest ./ --template react
npm install three @react-three/fiber @react-three/drei
```

#### [NEW] [index.css](file:///c:/00_Repos/Websites/Portfolio_Nick_VantaBlack/src/index.css)
- CSS reset, design tokens, typography, spacing scale
- `prefers-reduced-motion` media query
- Focus-visible states

---

### Phase 2: Shader Component

#### [NEW] [VoidBackground.jsx](file:///c:/00_Repos/Websites/Portfolio_Nick_VantaBlack/src/components/VoidBackground.jsx)
- R3F `<Canvas>` with full-screen plane
- Custom `<shaderMaterial>` with user's GLSL
- Lerped mouse tracking (0.05 factor)
- WebGL context loss handler
- `aria-hidden="true"`

#### [NEW] [metaball.glsl](file:///c:/00_Repos/Websites/Portfolio_Nick_VantaBlack/src/shaders/metaball.glsl)
- `precision highp float;` header
- smin, sdSphere, calcNormal functions
- Fresnel rim light + noise grain

---

### Phase 3: Homepage

#### [NEW] [App.jsx](file:///c:/00_Repos/Websites/Portfolio_Nick_VantaBlack/src/App.jsx)
- Lazy-load VoidBackground with `React.lazy()`
- `<Suspense>` fallback gradient
- Route structure

#### [NEW] Homepage Components
| Component | Purpose |
|-----------|---------|
| `Hero.jsx` | Value prop, CTAs |
| `Navigation.jsx` | Sticky header, mobile menu |
| `WorkGrid.jsx` | Asymmetric project layout |
| `Footer.jsx` | Nav links, socials |

---

### Phase 4: Core Pages

#### [NEW] Page Templates
- `AboutPage.jsx` — Bio, skills, philosophy
- `WorkPage.jsx` — Project gallery index
- `CaseStudy.jsx` — STAR method template
- `ContactPage.jsx` — Form or contact info

---

## Verification Plan

### Automated
```bash
npm run dev        # Dev server
npm run build      # Production bundle
npm run preview    # Test production build
```

### Manual Testing
1. Metaball renders and follows mouse
2. DOM text overlays shader correctly
3. Hover on nav → sphere radius increases
4. Mobile: touch works, 44px targets
5. `prefers-reduced-motion`: static fallback shows
6. Lighthouse: Performance > 90, Accessibility > 90

---

## Risk Mitigations

| Risk | Mitigation |
|------|------------|
| WebGL context loss | Fallback to CSS gradient |
| Motion sickness | `prefers-reduced-motion` check |
| Large bundle | Lazy-load R3F (~150KB) |
| Mobile GPU strain | Detect low-power, disable shader |
