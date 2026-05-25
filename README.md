# ShopEase — E-Commerce Platform

A fully functional e-commerce web application built using **HTML, CSS, and Vanilla JavaScript**, developed following a strict **Waterfall SDLC** methodology with complete phase documentation.

---

## Live Demo

> Open `index.html` in any browser — no build step, no dependencies.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox) |
| Logic | Vanilla JavaScript (ES6+) |
| Persistence | localStorage (simulating Firebase) |
| Methodology | Waterfall SDLC |

---

## Features

- Browse **20 products** across Electronics, Fashion, Home, and Books (representing 1,000+ catalogue)
- **Real-time search** and **category filtering**
- **Shopping cart** — add, remove, adjust quantities
- **Cart persists** across page reloads via localStorage
- **Secure login modal** with email/password validation
- **Toast notifications** for all user actions
- Fully **responsive design**

---

## Waterfall SDLC Documentation

This project was built following a structured Waterfall process. All phase documents are in `/docs/`:

| Phase | Document |
|-------|----------|
| Phase 1 — Requirements | `docs/phase1-requirements/requirements.md` |
| Phase 2 — Design | `docs/phase2-design/system-design.md` |
| Phase 3 — Implementation | `docs/phase3-implementation/implementation-log.md` |
| Phase 4 — Testing | `docs/phase4-testing/test-report.md` |
| Phase 5 — Deployment | `docs/phase5-deployment/deployment-guide.md` |

> 16 test cases documented · 100% pass rate · 2 bugs found and fixed

---

## Project Structure

```
ecommerce-waterfall/
├── index.html              # Main application
├── src/
│   ├── css/style.css       # All styles
│   └── js/app.js           # Product data, cart logic, auth
└── docs/
    ├── phase1-requirements/
    ├── phase2-design/
    ├── phase3-implementation/
    ├── phase4-testing/
    └── phase5-deployment/
```

---

## Deploying to GitHub Pages

```bash
git init
git add .
git commit -m "feat: ShopEase e-commerce - Waterfall SDLC"
git remote add origin https://github.com/<your-username>/ecommerce-waterfall.git
git push -u origin main
# Then enable GitHub Pages in repo Settings
```

---

## Author

**Maddisetty Bhagya Sri** — B.Tech CSE (AI/ML), Mohan Babu University  
[LinkedIn](https://linkedin.com) · [GitHub](https://github.com)
