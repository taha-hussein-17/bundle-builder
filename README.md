  # Bundle Builder

A production-ready React implementation of a multi-step security bundle builder based on the provided Figma design.

The application allows users to build a personalized security system, customize product variants, manage quantities, review their bundle in real time, and save their configuration for future visits.

---

## Preview

Desktop-first implementation with responsive behavior matching the provided design.

Features include:

- Multi-step accordion builder
- Live review panel
- Variant-specific quantities
- Dynamic pricing
- Local persistence
- Responsive layout

---

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Context API
- React Icons
- clsx

---

## Features

### Multi-Step Bundle Builder

- 4-step accordion workflow
- Step navigation
- Dynamic selected counters

### Product Configuration

- Variant selector
- Variant-specific quantities
- Dynamic product images
- Quantity stepper
- Discount badges
- Compare-at pricing

### Live Review Panel

- Automatically updates when products change
- Groups items by category
- Dynamic subtotal
- Dynamic discount
- Dynamic total
- Shipping summary
- Savings calculation

### Variant Logic

Each product variant maintains its own quantity.

Example:

- White ×2
- Black ×1

Switching between variants never removes previous selections.

### Persistence

Bundle configurations can be saved and restored using Local Storage.

---

## Folder Structure

```text
src
│
├── assets
│
├── components
│   ├── accordion
│   ├── layout
│   ├── product
│   ├── review
│   ├── stepper
│   └── icons
│
├── context
│
├── data
│
├── hooks
│
├── types
│
└── utils
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/taha-hussein-17/bundle-builder.git
```

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Build production

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

## Design Decisions

- Component-driven architecture
- Reusable UI components
- Data-driven rendering
- Strong TypeScript typing
- Centralized state management using Context API
- Separation of presentation and business logic

---

## Responsive Design

Optimized for:

- Desktop
- Laptop
- Tablet
- Mobile

The layout automatically adapts while preserving usability and visual consistency.

---

## Performance

- Memoized computed values
- Minimal unnecessary re-renders
- Data-driven rendering
- Optimized component composition

---

## Assignment Requirements

✔ Responsive Layout

✔ Multi-step Accordion

✔ Live Review Panel

✔ Dynamic Pricing

✔ Variant-specific Quantity

✔ Local Storage Persistence

✔ Data-driven UI

✔ TypeScript

✔ Production-ready Component Structure

---
# Screenshots

## Desktop

![Desktop](./screenshots/desktop.png)

## Tablet

![Tablet](./screenshots/tablet.png)

## Mobile

![Mobile](./screenshots/mobile.png)

## Author

Taha Hussein

Frontend Developer

GitHub:
https://github.com/taha-hussein-17

Demo Link:
https://bundle-builder-gilt.vercel.app/