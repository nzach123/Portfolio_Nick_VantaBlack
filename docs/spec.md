# Portfolio Technical Specification

## Overview
High-performance portfolio for corporate content transformation specialist. React + R3F + Vite stack with WebGL metaball shader.

---

## Stack

| Layer | Technology |
|-------|------------|
| Framework | React 18 + Vite 5 |
| 3D/WebGL | React-Three-Fiber, drei, three.js |
| Styling | CSS Custom Properties (no Tailwind) |
| Fonts | Space Grotesk (headings), Inter (body) |
| Deploy | Static export (Vercel/Netlify) |

---

## Design Tokens

### Colors
```css
--bg-primary: #0A0A0F;
--bg-surface: #14141A;
--bg-hover: #1E1E26;
--text-primary: #FAFAFA;
--text-secondary: #A1A1AA;
--accent: #3B82F6;
--accent-hover: #60A5FA;
```

### Typography
```css
--font-heading: 'Space Grotesk', sans-serif;
--font-body: 'Inter', sans-serif;
--h1: clamp(3rem, 8vw, 6rem);
--h2: clamp(2rem, 5vw, 3.5rem);
--body: 1rem / 1.6;
```

### Spacing (8pt grid)
```css
--space-1: 8px;   --space-2: 16px;
--space-3: 24px;  --space-4: 32px;
--space-6: 48px;  --space-8: 64px;
--space-10: 80px; --space-15: 120px;
```

---

## Shader Specification

### Metaball Fragment Shader
| Uniform | Type | Purpose |
|---------|------|---------|
| `uTime` | float | Animation driver |
| `uMouse` | vec2 | Normalized cursor (0-1) |
| `uResolution` | vec2 | Canvas dimensions |
| `uSphereRadius` | float | Dynamic radius (hover effect) |

### Core Functions
- `smin(a, b, k)` — Smooth minimum for blob merge (k=0.7)
- `sdSphere(p, r)` — Signed distance to sphere
- `calcNormal(p)` — Surface normals via gradient
- Fresnel rim light: `pow(1.0 - dot(normal, -rd), 3.0)`
- Noise grain: `fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453) * 0.1`

### Performance Requirements
- Canvas resolution: 50% of viewport
- RAF with 60fps cap
- Pause when off-screen (IntersectionObserver)
- Context loss fallback to CSS gradient
- `prefers-reduced-motion` → static fallback

---

## Component Architecture

```
App.jsx
├── VoidBackground (lazy-loaded)
│   └── <Canvas> + <shaderMaterial>
├── Navigation
├── <Routes>
│   ├── HomePage
│   │   ├── Hero
│   │   ├── WorkGrid
│   │   ├── AboutTeaser
│   │   └── ContactCTA
│   ├── AboutPage
│   ├── WorkPage
│   ├── CaseStudy (dynamic)
│   └── ContactPage
└── Footer
```

---

## Accessibility Requirements

- Semantic HTML (H1-H6 hierarchy per page)
- `aria-hidden="true"` on decorative canvas
- Skip-to-content link
- Focus visible states (`:focus-visible`)
- Touch targets ≥ 44px
- Color contrast ≥ 4.5:1 (WCAG AA)
- `prefers-reduced-motion` respected

---

## Browser Support

| Browser | Version |
|---------|---------|
| Chrome | 90+ |
| Firefox | 90+ |
| Safari | 14+ |
| Edge | 90+ |
| Mobile Safari | 14+ |
| Chrome Android | 90+ |

WebGL fallback required for: IE11, older mobile devices, low-power mode.
