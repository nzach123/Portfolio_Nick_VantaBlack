# Initial Concept

Build a high-performance portfolio showcasing corporate content transformation expertise. React + R3F + Vite with WebGL metaball shader.

**Value Prop:** *"I transform corporate complexity into content that connects — inside and out, and cuts through the noise."*

---

# Product Guide

## Vision
Build a high-performance portfolio website that showcases expertise in transforming corporate complexity into connecting content. The site will utilize a modern tech stack (React, R3F, Vite) and feature a distinctive WebGL metaball shader to visually represent the value proposition.

**Value Proposition:** *"I transform corporate complexity into content that connects — inside and out, and cuts through the noise."*

## Target Audience
- Corporate clients seeking content strategy and transformation.
- Potential employers and recruiters in the tech/creative industry.
- Design and development peers.

## Core Features
1.  **Immersive Visuals:** A custom WebGL metaball shader (`VoidBackground`) with mouse tracking, Fresnel rim lighting, and noise grain, built using React-Three-Fiber.
2.  **Homepage Experience:** A high-impact Hero section, sticky Navigation, an asymmetric WorkGrid for project previews, and a Footer.
3.  **Comprehensive Portfolio:** Dedicated pages for About (bio, skills), Work (gallery index), and detailed Case Studies using the STAR method.
4.  **Performance & Accessibility:**
    -   Optimized for high performance (Lighthouse > 90).
    -   Fully accessible (WCAG AA compliant, semantic HTML, keyboard navigation).
    -   `prefers-reduced-motion` support with static fallbacks.
    -   Lazy-loaded 3D elements for faster initial load.

## Design & Experience
-   **Aesthetic:** Dark mode, minimalist, and professional.
-   **Typography:** Space Grotesk for headings, Inter for body text.
-   **Color Palette:** Deep dark backgrounds (`#0A0A0F`, `#14141A`) with bright accents (`#FAFAFA` text, `#3B82F6` blue accent).
-   **Interaction:** Subtle responsiveness to user input (mouse hover effects on shader) without compromising usability.

## Success Criteria
-   Successful implementation of the custom shader with no performance bottlenecks on target devices.
-   Seamless mobile experience with appropriate fallbacks for older devices.
-   Clear communication of the user's professional narrative and case studies.
-   Deployment as a static site (Vercel/Netlify) with excellent Core Web Vitals.