<div align="center">

<img src="docs/assets/hero.svg" alt="Zizo Automotive Showcase v2.2" width="100%" />


# Zizo Car Accessories — Interactive Automotive Showcase

**High-craft RTL Arabic dark-mode automotive styling & accessories storefront powered by React 19, TypeScript, Tailwind CSS v4, GSAP, Lenis, and Motion.**

[![Live Demo](https://img.shields.io/badge/Live_Site-GitHub_Pages-F59E0B?style=for-the-badge&logo=githubpages&logoColor=black)](https://hafizbasem.github.io/zizo-car-accessories/)
[![CI Build](https://github.com/hafizbasem/zizo-car-accessories/actions/workflows/ci.yml/badge.svg)](https://github.com/hafizbasem/zizo-car-accessories/actions/workflows/ci.yml)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=black)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](LICENSE)

</div>

---

## Overview

A modern, motion-driven Arabic (`dir="rtl"`) automotive services and accessories experience built for **Zizo Car Accessories (Makkah)**. Designed around dark obsidian surfaces, smooth Lenis scrolling, interactive tint/accessory comparisons, and instant WhatsApp booking flows.

### Interactive Highlights

| Component | Feature |
| :--- | :--- |
| **`IgnitionPreloader`** | Cinematic startup sequence with smooth handoff to the hero canvas |
| **`InteractiveCarHero`** | Animated automotive showcase with live visual cues and ambient lighting |
| **`MakkahHeatAndMatcher`** | Interactive climate & thermal-tint matcher tailored for high-heat driving |
| **`BeforeAfterCompare`** | Draggable before/after visual comparison slider for detailing & tinting |
| **`CatalogShowcase`** | Filterable 6-category accessories catalog (Thermal Tint, Dashcams, Seat Covers, LEDs, Detailing, Exterior) |
| **`BookingWizard`** | Guided service & appointment builder generating ready-to-send booking summaries |
| **`LiveTelemetryMarquee` & `hours.ts`** | Real-time open/closed shop status banner based on Makkah local time |

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + Cairo / Tajawal Arabic typography
- **Animation & Physics:** GSAP 3 + Motion (`motion/react`) + Lenis smooth scroll
- **Icons & Feedback:** Lucide React + Web Haptics helper (`src/utils/haptics.ts`)

---

## Quick Start

```bash
git clone https://github.com/hafizbasem/zizo-car-accessories.git
cd zizo-car-accessories
npm ci
npm run dev
```

### Build & Preview

```bash
npm run build
npm run preview
```

---

## Project Structure

```text
src/
├── components/
│   ├── AmbientMotionCanvas.tsx
│   ├── BeforeAfterCompare.tsx
│   ├── BookingWizard.tsx
│   ├── CatalogShowcase.tsx
│   ├── HeaderNav.tsx
│   ├── IgnitionPreloader.tsx
│   ├── InteractiveCarHero.tsx
│   ├── LiveTelemetryMarquee.tsx
│   ├── MakkahHeatAndMatcher.tsx
│   ├── MotionPrimitives.tsx
│   ├── QualityAndLocationFooter.tsx
│   └── ServicesStorySection.tsx
├── data/business.ts
└── utils/
    ├── haptics.ts
    └── hours.ts
```

---

## Contributing & Security

- See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
- Report security issues privately via [SECURITY.md](SECURITY.md).

## License

Released under the [MIT License](LICENSE).
