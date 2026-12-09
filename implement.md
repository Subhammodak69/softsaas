# implement.md — Freelancer Portfolio Website (CRA, Static)

A modern, colorful, animated portfolio site for our freelance team. It showcases the projects we built for clients, shows three-tier pricing, and has a contact section. All content comes from JSON files, so we can add a project without touching components.

---

## 1. Goals

- Present us professionally even though we have no registered company.
- Showcase real client projects with details, screenshots and links.
- Show clear 3-tier pricing.
- Make it easy for new clients to contact us.
- Modern, colorful UI with high-profile animations.
- Separate layouts for mobile, tablet, desktop and large screens (not just shrunk desktop).

---

## 2. Tech Stack

| Purpose | Choice | Why |
|---|---|---|
| Framework | Create React App (existing) | Already set up |
| Animations | `framer-motion` | Scroll reveals, page transitions, hover, layout animations |
| Scroll effects | `react-intersection-observer` | Trigger animations on view, count-up stats |
| Icons | `react-icons` | Large icon set, tree-shakable |
| Carousel / lightbox | `yet-another-react-lightbox` (or `swiper`) | Screenshot gallery |
| Background effects | CSS gradients/blobs, optional `tsparticles` | Colorful hero without heavy assets |
| Styling | CSS Modules + CSS variables | No extra runtime, easy theming |
| Contact form | Web3Forms / Formspree / EmailJS | Works on a static site, no backend |
| Routing | `react-router-dom` (HashRouter for static hosting) | Project detail pages |
| Hosting | Netlify / Vercel / GitHub Pages | Free static hosting |

Install:
```bash
npm i framer-motion react-icons react-intersection-observer react-router-dom yet-another-react-lightbox
```

---

## 3. Folder Structure

```
src/
├─ data/
│  ├─ site.json          # brand name, tagline, social links, contact info, stats
│  ├─ projects.json      # all showcased projects
│  ├─ pricing.json       # 3 tiers
│  ├─ services.json      # what we offer
│  └─ testimonials.json  # optional client quotes
├─ assets/
│  ├─ screenshots/       # project images (webp, optimized)
│  └─ logo/
├─ components/
│  ├─ layout/            # Navbar, Footer, MobileMenu, ScrollProgress
│  ├─ sections/          # Hero, About, Services, Projects, Pricing, Process, Testimonials, Contact
│  ├─ ui/                # Button, Card, Badge, SectionTitle, Modal, Tag
│  └─ animations/        # Reveal, StaggerGroup, Parallax, CountUp, Marquee
├─ hooks/                # useMediaQuery, useScrollSpy, useTheme
├─ pages/                # Home, ProjectDetail, NotFound
├─ styles/               # variables.css, global.css, breakpoints, animations.css
├─ utils/
├─ App.js
└─ index.js
```

---

## 4. Data Schemas (JSON)

### 4.1 `projects.json`
```json
[
  {
    "id": "restaurant-ordering",
    "title": "Restaurant Online Ordering",
    "client": "Local restaurant (name optional)",
    "category": "Web App",
    "year": 2026,
    "duration": "6 weeks",
    "role": "Full-stack development",
    "summary": "One-line description shown on the card.",
    "description": "Longer description for the detail page.",
    "problem": "What the client needed.",
    "solution": "What we built.",
    "results": ["Orders up 40%", "Page load under 2s"],
    "techStack": ["React", "Node.js", "MongoDB"],
    "thumbnail": "/screenshots/restaurant/cover.webp",
    "screenshots": [
      { "src": "/screenshots/restaurant/1.webp", "alt": "Home page", "device": "desktop" },
      { "src": "/screenshots/restaurant/2.webp", "alt": "Menu on mobile", "device": "mobile" }
    ],
    "links": {
      "live": "https://example.com",
      "github": "",
      "caseStudy": ""
    },
    "featured": true,
    "accent": "#7C3AED"
  }
]
```

### 4.2 `pricing.json`
```json
[
  {
    "id": "starter",
    "name": "Starter",
    "tagline": "For small businesses & landing pages",
    "price": 9999,
    "currency": "INR",
    "billing": "one-time",
    "popular": false,
    "features": ["1-3 page website", "Responsive design", "Contact form", "Basic SEO", "7 days support"],
    "cta": "Get Started",
    "gradient": ["#06B6D4", "#3B82F6"]
  },
  { "id": "business", "name": "Business", "popular": true, "...": "..." },
  { "id": "premium",  "name": "Premium",  "popular": false, "...": "..." }
]
```
Prices are placeholders; we will set the real numbers. Also include a note: "Custom quote available".

### 4.3 `site.json`
Brand/team name, tagline, hero text, about text, social links (GitHub, LinkedIn, Instagram, WhatsApp), email, phone, stats (projects done, happy clients, years), team members (name, role, photo).

### 4.4 `services.json` and `testimonials.json`
Simple arrays: icon, title, description. Testimonials: name, role, quote, avatar. Only use real quotes from clients with permission.

---

## 5. Pages & Sections

**Home (single page with scroll-spy navbar)**

1. **Navbar**: logo/brand, links (Home, Services, Projects, Pricing, Contact), "Hire Us" button. Glass blur, hides on scroll down, shows on scroll up. Scroll progress bar on top.
2. **Hero**: big gradient headline with animated word rotation (e.g. "Websites / Apps / Brands"), subtext, two CTAs (View Projects, Get a Quote), floating animated shapes/blobs, mock device frames with parallax.
3. **Stats strip**: count-up numbers (projects, clients, technologies).
4. **Services**: 4-6 cards with icons, hover tilt and glow.
5. **Projects showcase**:
   - Category filter chips (All / Web / Mobile / E-commerce ...) with animated layout transition.
   - Cards: thumbnail, title, tags, tech badges, "View Details" and "Live" buttons.
   - Hover: image zoom, gradient overlay, slide-up details.
6. **Process**: timeline (Discuss → Design → Build → Deliver → Support), animated line draws on scroll.
7. **Pricing**: 3 tier cards, middle one highlighted as "Most Popular", monthly/one-time toggle optional, FAQ below.
8. **Testimonials**: carousel (only if we have real ones, else hide the section automatically when JSON is empty).
9. **Contact**: form (name, email, phone, project type, budget, message) + side panel with email, WhatsApp, socials. Success/error toast.
10. **Footer**: links, socials, "Made by <team name>", back-to-top.

**Project Detail page (`/project/:id`)**
- Hero with title, category, year, accent gradient.
- Screenshot gallery (lightbox, swipe on mobile, desktop/mobile device grouping).
- Overview, problem, solution, results, tech stack.
- Live / GitHub / case-study buttons.
- Next / previous project navigation.

---

## 6. Design System

**Colors (CSS variables)**
```css
:root {
  --bg: #0B0B1A;
  --surface: #14142B;
  --text: #F5F5FF;
  --muted: #A0A0C0;
  --primary: #7C3AED;   /* violet */
  --secondary: #06B6D4; /* cyan */
  --accent: #F43F5E;    /* pink-red */
  --warm: #F59E0B;      /* amber */
  --gradient-main: linear-gradient(135deg, #7C3AED, #06B6D4);
  --gradient-hot: linear-gradient(135deg, #F43F5E, #F59E0B);
}
```
- Dark theme by default, with a light-theme toggle (stored in localStorage).
- Mix gradient text, glassmorphism cards, soft glows, subtle noise texture.

**Typography**: Poppins or Plus Jakarta Sans for headings, Inter for body (Google Fonts, `display=swap`). Fluid sizes with `clamp()`.

**Spacing/radius**: 8px scale, large radius (16-24px) on cards, consistent shadows.

---

## 7. Animation Plan

| Where | Animation |
|---|---|
| Page load | Preloader with logo, then hero staggered entrance |
| Hero | Gradient text shift, rotating words, floating blobs, mouse-parallax on desktop, tilt on devices mockups |
| Sections | Fade/slide-up reveal on scroll, staggered children |
| Section titles | Underline draws in, gradient sweep |
| Cards | Hover lift + glow border, 3D tilt (desktop only) |
| Stats | Count-up when visible |
| Project filter | `AnimatePresence` + `layout` for smooth reorder |
| Project images | Zoom on hover, shared-element transition to detail page |
| Pricing | Popular card pulse/glow, features tick in sequentially |
| Process | SVG line draw while scrolling |
| Buttons | Magnetic hover, ripple, arrow slide |
| Cursor (desktop) | Optional custom glow cursor following the pointer |
| Navbar | Hide/show on scroll, active-link indicator slides |
| Page routes | Fade/slide transition between Home and Detail |

Rules:
- Respect `prefers-reduced-motion`: disable parallax/large motion and keep simple fades.
- Animate only `transform` and `opacity` for performance.
- Disable heavy effects (particles, tilt, custom cursor) on touch devices.

---

## 8. Responsive Strategy (separate layouts per device)

| Device | Width | Layout |
|---|---|---|
| Mobile | < 640px | Single column, bottom-sheet style full-screen menu (hamburger), stacked hero, projects as horizontal swipe cards or single column, pricing as swipeable carousel with "Popular" first, sticky "Get Quote" bar at bottom, large tap targets (min 44px) |
| Large mobile / small tablet | 640-767px | 2-column grids for services, projects single/2 column |
| Tablet | 768-1023px | 2-column projects, pricing 3 cards compact or 1+2 layout, collapsed nav with slide-in drawer, split hero |
| Desktop | 1024-1439px | Full navbar, 3-column projects, 3-column pricing side by side, split hero with device mockups, sticky side elements |
| Large / wide | >= 1440px | Max-width container (1280-1400px), bigger type scale, extra whitespace, 4-column services, richer parallax |

Implementation:
- Mobile-first CSS with `min-width` media queries.
- `useMediaQuery` hook so different **components** render per device (e.g. `<PricingCarousel />` on mobile vs `<PricingGrid />` on desktop; `<MobileMenu />` vs `<DesktopNav />`), not just CSS tweaks.
- Images: `srcset`/`sizes`, WebP, lazy loading (`loading="lazy"`), explicit width/height to avoid layout shift.
- Test at 360, 390, 768, 1024, 1280, 1536, 1920 widths and in landscape.

---

## 9. Contact Form (static-site friendly)

1. Use **Web3Forms** or **Formspree** (free tier), or **EmailJS**. Put the access key in `.env` as `REACT_APP_FORM_KEY`.
2. Validate on the client (required fields, email format, min message length), with honeypot field for spam.
3. Show loading state, then success/error toast.
4. Add fallback buttons: `mailto:`, WhatsApp click-to-chat (`https://wa.me/<number>?text=...`), and phone.
5. Optional: reCAPTCHA / hCaptcha later.

---

## 10. SEO, Accessibility, Performance

- `react-helmet-async` for per-page title/description; Open Graph and Twitter cards with a preview image.
- `sitemap.xml`, `robots.txt`, favicon and manifest in `public/`.
- Semantic HTML (`header`, `main`, `section`, `nav`, `footer`), alt text on every screenshot, visible focus states, keyboard-navigable menu and lightbox, color contrast >= 4.5:1.
- Compress screenshots to WebP (< 200 KB each), lazy-load below the fold, `React.lazy` for the detail page, preload fonts.
- Target Lighthouse >= 90 on Performance, Accessibility, Best Practices, SEO.

---

## 11. Build Phases

**Phase 1 - Foundation**
- [ ] Install dependencies, set up folder structure
- [ ] `variables.css`, global styles, fonts, theme toggle
- [ ] Create all JSON files with sample data
- [ ] Router setup (HashRouter), layout shell, Navbar, Footer

**Phase 2 - Core sections**
- [ ] Hero with animations
- [ ] Stats, Services
- [ ] Projects grid + filter + cards (reading `projects.json`)
- [ ] Pricing (3 tiers from `pricing.json`)
- [ ] Contact form + contact info panel

**Phase 3 - Detail & polish**
- [ ] Project detail page with screenshot gallery and lightbox
- [ ] Process timeline, testimonials (hidden when empty)
- [ ] Scroll progress, preloader, route transitions, hover effects

**Phase 4 - Responsive**
- [ ] Mobile layout (menu, swipe cards, pricing carousel, sticky CTA)
- [ ] Tablet layout
- [ ] Desktop and large-screen layouts
- [ ] Reduced-motion and touch-device fallbacks

**Phase 5 - Quality & launch**
- [ ] Replace sample data with real projects, screenshots and prices
- [ ] SEO meta, OG image, favicon
- [ ] Lighthouse + cross-browser testing (Chrome, Safari, Firefox, Android/iOS)
- [ ] Deploy to Netlify/Vercel/GitHub Pages and connect a custom domain if we buy one

---

## 12. Adding a New Project (workflow)

1. Put optimized screenshots in `src/assets/screenshots/<project-id>/` (or `public/screenshots/...`).
2. Append a new object to `src/data/projects.json` using the schema in section 4.1.
3. Save. The card, filter chip and detail page appear automatically.

---

## 13. Open Questions / Decisions Needed

- Team/brand name and logo (we are not a company, so a "Studio" / team name works).
- Final price numbers and currency for the three tiers.
- Which projects can be shown publicly (client permission) and whether client names are shown.
- Contact method preference: form service, WhatsApp number, email.
- Dark-only or dark + light themes.
- Do we want a blog or case-study section later?

---

## 14. Definition of Done

- All sections render from JSON with no hard-coded content.
- Every project has details, screenshots and working links.
- Three pricing tiers display correctly on every breakpoint.
- Contact form delivers messages to our email.
- Smooth animations at 60fps, with reduced-motion respected.
- Distinct mobile, tablet, desktop and large-screen layouts verified.
- Lighthouse scores >= 90 and site is deployed.
