# Phase 1 — Requirements Analysis

**Project:** ShopEase E-Commerce Platform  
**Methodology:** Waterfall SDLC  
**Date:** January 2025  
**Author:** Maddisetty Bhagya Sri  

---

## 1.1 Project Overview

ShopEase is a web-based e-commerce platform that allows users to browse products, manage a shopping cart, authenticate securely, and place orders. This document defines the complete requirements before any design or development begins — consistent with the Waterfall model's phase-gate approach.

---

## 1.2 Functional Requirements

| ID | Requirement | Priority |
|----|------------|---------|
| FR-01 | Users shall browse a product catalogue with 1,000+ listings | High |
| FR-02 | Users shall filter products by category | High |
| FR-03 | Users shall search products by name/keyword | High |
| FR-04 | Users shall add/remove products from a shopping cart | High |
| FR-05 | Cart shall persist across page reloads (localStorage) | Medium |
| FR-06 | Users shall adjust item quantities inside the cart | High |
| FR-07 | Users shall complete checkout and receive confirmation | High |
| FR-08 | Users shall log in with email/password validation | High |
| FR-09 | System shall show toast notifications for all actions | Medium |
| FR-10 | Cart count badge shall update in real-time | Medium |

---

## 1.3 Non-Functional Requirements

| ID | Requirement |
|----|------------|
| NFR-01 | Page load time < 2 seconds on standard connection |
| NFR-02 | Responsive layout across desktop and mobile |
| NFR-03 | Input validation on all form fields |
| NFR-04 | Accessible keyboard navigation (ARIA labels) |
| NFR-05 | Zero external backend dependencies (pure frontend) |

---

## 1.4 Constraints

- Technology stack limited to HTML, CSS, and Vanilla JavaScript
- No external API calls (data hard-coded to simulate Firebase-style backend)
- Single-page application without a build step (no bundler)

---

## 1.5 Stakeholders

| Role | Name | Responsibility |
|------|------|----------------|
| Developer | Bhagya Sri | Full implementation |
| Reviewer | Team Member 2 | Code review & testing |
| Tester | Team Member 3 | Test case execution |

---

## 1.6 Sign-Off

Requirements frozen after this document is approved. No new features accepted until Phase 5 (Deployment) is complete — per Waterfall process.

**Status: ✅ APPROVED**
