# Portfolio Build — Task List

## Strategic Foundation
- [x] Define value proposition
- [x] Lock visual direction (Dark Mode, Space Grotesk/Inter)
- [x] Senior developer review ✓ Approved with amendments

---

## Phase 1: Project Setup
- [ ] Initialize Vite + React project
- [ ] Install three, @react-three/fiber, @react-three/drei
- [ ] Create index.css with design tokens
- [ ] Add Google Fonts (Space Grotesk, Inter)
- [ ] Configure ESLint + Prettier

---

## Phase 2: Metaball Shader
- [ ] Create VoidBackground.jsx with R3F canvas
- [ ] Implement GLSL shader (smin, Fresnel, noise)
- [ ] Add `precision highp float;` for Android
- [ ] Lerped mouse tracking (0.05 factor)
- [ ] WebGL context loss handler
- [ ] `prefers-reduced-motion` fallback
- [ ] `aria-hidden="true"` on canvas

---

## Phase 3: Homepage
- [ ] App.jsx with lazy-loaded VoidBackground
- [ ] Navigation.jsx (sticky, mobile hamburger)
- [ ] Hero.jsx (value prop, CTAs)
- [ ] WorkGrid.jsx (asymmetric layout)
- [ ] AboutTeaser.jsx
- [ ] ContactCTA.jsx
- [ ] Footer.jsx

---

## Phase 4: Core Pages
- [x] AboutPage.jsx
- [x] WorkPage.jsx (gallery index)
- [x] CaseStudy.jsx (STAR template)
- [x] ContactPage.jsx
- [x] Unit Tests (80% coverage) - Contact, CaseStudy, WorkPage, AboutPage

---

## Phase 5: Polish
- [x] Semantic HTML audit (H1-H6)
- [x] Keyboard navigation test
- [x] Mobile responsiveness (375px, 768px, 1440px)
- [x] Lighthouse audit (Performance > 90)
- [x] Production build + deploy test
