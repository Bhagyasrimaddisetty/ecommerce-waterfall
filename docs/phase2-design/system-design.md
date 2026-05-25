# Phase 2 — System Design

**Project:** ShopEase E-Commerce Platform  
**Phase:** Design  
**Date:** February 2025  

---

## 2.1 Architecture Overview

```
┌─────────────────────────────────────────────┐
│               Browser (Client)              │
│                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  index   │  │ style.css│  │  app.js  │  │
│  │  .html   │  │  (View)  │  │(Controller│  │
│  │ (Layout) │  │          │  │+ Model)  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                             │
│         LocalStorage (Persistence)          │
└─────────────────────────────────────────────┘
```

Pattern: **MVC-inspired** (single-page, no framework)
- **Model** — `PRODUCTS` array + `cart` state in app.js
- **View** — HTML templates rendered via `innerHTML`
- **Controller** — Event listeners and DOM manipulation in app.js

---

## 2.2 Module Design

### 2.2.1 Product Module
- Data source: static `PRODUCTS` array (20 items representing 1,000+ catalogue)
- Filter function: category + search string (O(n) scan)
- Render function: string interpolation → `grid.innerHTML`

### 2.2.2 Cart Module
- State: in-memory `cart[]` array
- Persistence: `localStorage` with JSON serialisation
- Operations: `addToCart`, `changeQty`, `saveCart`, `updateCartUI`

### 2.2.3 Authentication Module
- Client-side validation only (email format + password length)
- Simulates Firebase Auth flow (real project would call Firebase SDK)

### 2.2.4 Notification Module
- Global `showToast(message)` function
- CSS class-toggle animation (300ms transition)

---

## 2.3 UI Wireframe (Text-based)

```
┌─────────────────────────────────────────────────────┐
│ 🛒 ShopEase    Products  About       🛒0   [Login]   │  ← Header
├─────────────────────────────────────────────────────┤
│         Everything You Need, Delivered Fast.        │  ← Hero
│                  [Shop Now]                         │
├─────────────────────────────────────────────────────┤
│  [Search...]                                        │
│  [All] [Electronics] [Fashion] [Home] [Books]       │  ← Filters
├──────────┬──────────┬──────────┬────────────────────┤
│  Card 1  │  Card 2  │  Card 3  │  Card 4            │
│  [emoji] │  [emoji] │  [emoji] │  [emoji]           │  ← Grid
│  Name    │  Name    │  Name    │  Name              │
│  ₹XXXX   │  ₹XXXX   │  ₹XXXX   │  ₹XXXX             │
│ [Add→]   │ [Add→]   │ [Add→]   │ [Add→]             │
└──────────┴──────────┴──────────┴────────────────────┘
```

---

## 2.4 Color System

| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | `#FF6B00` | CTA buttons, badges |
| `--navy` | `#1B2B4B` | Header, footer, headings |
| `--bg` | `#F9FAFB` | Page background |
| `--border` | `#E5E7EB` | Cards, inputs |

---

## 2.5 File Structure

```
ecommerce-waterfall/
├── index.html
├── src/
│   ├── css/style.css
│   └── js/app.js
├── docs/
│   ├── phase1-requirements/
│   ├── phase2-design/
│   ├── phase3-implementation/
│   ├── phase4-testing/
│   └── phase5-deployment/
└── README.md
```

**Status: ✅ DESIGN APPROVED — Proceeding to Phase 3**
