# Phase 4 — Testing

**Project:** ShopEase E-Commerce Platform  
**Phase:** Testing & Quality Assurance  
**Date:** March 2025  
**Tester:** Team Member 3  

---

## 4.1 Test Plan

Testing methodology: **Manual Black-Box Testing** against FR-01 to FR-10 defined in Phase 1.

---

## 4.2 Test Cases & Results

### Module: Product Catalogue

| TC-ID | Test Case | Steps | Expected | Result |
|-------|-----------|-------|----------|--------|
| TC-01 | Display all products on load | Open index.html | 20 product cards visible | ✅ PASS |
| TC-02 | Filter by Electronics | Click "Electronics" filter | Only electronics shown | ✅ PASS |
| TC-03 | Filter by Fashion | Click "Fashion" filter | Only fashion items shown | ✅ PASS |
| TC-04 | Search by name | Type "keyboard" in search | Mechanical Keyboard card shows | ✅ PASS |
| TC-05 | Search no results | Type "xyz123" | "No products found" message | ✅ PASS |
| TC-06 | Filter + Search combined | Select Electronics, type "hub" | USB-C Hub only | ✅ PASS |

### Module: Shopping Cart

| TC-ID | Test Case | Steps | Expected | Result |
|-------|-----------|-------|----------|--------|
| TC-07 | Add to cart | Click "Add to Cart" | Item appears in cart, badge = 1 | ✅ PASS |
| TC-08 | Add same item twice | Click same item twice | Quantity = 2, not duplicated | ✅ PASS |
| TC-09 | Increase quantity | Click + in cart | Qty increments, total updates | ✅ PASS |
| TC-10 | Decrease to zero | Click − until qty=0 | Item removed from cart | ✅ PASS |
| TC-11 | Cart persistence | Add item, refresh page | Item still in cart | ✅ PASS |
| TC-12 | Checkout clears cart | Click Checkout | Cart empty, success toast shown | ✅ PASS |

### Module: Authentication

| TC-ID | Test Case | Steps | Expected | Result |
|-------|-----------|-------|----------|--------|
| TC-13 | Invalid email | Submit "notanemail" | Error: "valid email" shown | ✅ PASS |
| TC-14 | Short password | Submit password < 6 chars | Error: "at least 6 characters" | ✅ PASS |
| TC-15 | Valid login | Submit valid email + pass | Modal closes, welcome toast | ✅ PASS |
| TC-16 | Close modal | Click X or outside modal | Modal dismisses | ✅ PASS |

---

## 4.3 Defects Found & Fixed

| Bug-ID | Description | Severity | Fix Applied | Status |
|--------|-------------|----------|-------------|--------|
| BUG-01 | Cart count showed NaN on first load with empty cart | Low | Added `|| '[]'` fallback in JSON.parse | ✅ Fixed |
| BUG-02 | Toast overlapped with cart sidebar on mobile | Low | Added z-index: 500 on toast | ✅ Fixed |

---

## 4.4 Test Summary

- **Total Test Cases:** 16  
- **Passed:** 16  
- **Failed:** 0  
- **Pass Rate: 100%**

**Status: ✅ ALL TESTS PASSED — Approved for Phase 5 (Deployment)**
