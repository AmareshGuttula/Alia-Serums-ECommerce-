# Alia Serum — Luxury Skincare Website

A premium D2C skincare website built with **Next.js (App Router)**, **Tailwind CSS**, and **Framer Motion**.  
The project focuses on **minimal design**, **glassmorphism UI**, and **clean component architecture**, inspired by luxury beauty brands.

---

##  Live Pages

- Home → `/`
- About Us → `/about`
- Shop → `/shop`
- Skin Lab → `/skin-lab`

Each route is implemented using the **Next.js App Router** for scalability and SEO.

---

##  Project Purpose

This repository serves as:
- A **luxury skincare brand website**
- A **frontend UI/UX reference**
- A **Next.js App Router boilerplate**
- A **glassmorphism design system example**

Built to demonstrate **professional frontend structure**, not just visuals.

---

##  Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **State Management:** React Context
- **Linting:** ESLint
- **Architecture:** Component-driven

---

##  Folder Structure (Explained)

```
src/
├── app/
│   ├── page.tsx              → Home page
│   ├── layout.tsx            → Root layout (Navbar + Footer)
│   ├── globals.css           → Global styles & Tailwind setup
│   ├── favicon.ico
│   ├── about/
│   │   └── page.tsx          → About page
│   ├── shop/
│   │   └── page.tsx          → Shop page
│   └── skin-lab/
│       └── page.tsx          → Skin Lab page
│
├── components/
│   ├── Navbar.tsx            → Glassmorphism navbar
│   ├── Hero.tsx              → Editorial hero section
│   ├── HighlightBanner.tsx   → CTA highlight section
│   ├── BestSellers.tsx       → Best seller section
│   ├── ProductCard.tsx       → Glass-style product card
│   ├── CartDrawer.tsx        → Cart side drawer
│   ├── AboutUs.tsx           → About brand section
│   ├── TrustIcons.tsx        → Trust & value indicators
│   ├── Testimonials.tsx      → Customer reviews
│   ├── FAQ.tsx               → FAQ section
│   ├── Footer.tsx            → Footer layout
│   └── Providers.tsx         → Global providers wrapper
│
├── context/
│   └── CartContext.tsx       → Cart state management
│
public/
└── images/                   → All static images (added manually)
```

---

##  Component Architecture

- All UI is **section-based**
- Each section lives in its own reusable component
- Pages only **compose components**, not logic
- Business logic (cart) is separated using Context API

This keeps the codebase:
- Clean
- Scalable
- Easy to maintain

---

##  UI & Design System

### Visual Style
- Minimal
- Premium
- Editorial
- Glassmorphism (soft blur, thin borders)

### Animations
- Framer Motion used for:
  - Section reveal
  - Hover interactions
  - Button micro-interactions
- No heavy or distracting motion
- Optimized for smooth performance

---

##  Cart System

- Global cart state handled via `CartContext`
- Cart UI rendered using `CartDrawer`
- Ready for future checkout integration

---

##  Responsiveness

- Desktop-first layout
- Fully responsive for:
  - Tablets
  - Mobile devices
- Adaptive typography
- Reduced blur effects on mobile for performance

---

##  Getting Started

```bash
npm install
npm run dev
```

Visit:
```
http://localhost:3000
```

---

##  Future Enhancements

- AI Skin Analyzer (Skin Lab)
- Product detail pages
- Checkout & payment flow
- CMS integration
- Dark glassmorphism theme
- Accessibility improvements

---

##  This Project As a Byproduct

This repository can be reused as:
- A **Next.js App Router starter**
- A **luxury brand UI kit**
- A **glassmorphism design reference**
- A **frontend interview showcase**

---

##  License

This project is intended for **educational, learning, and showcase purposes**.  
You are free to reuse the structure and UI patterns.

---

##  Author

Built with a focus on:
- Clean code
- Modern frontend architecture
- Premium UI/UX principles
