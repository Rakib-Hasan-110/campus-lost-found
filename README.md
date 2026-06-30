# Campus Lost & Found — Landing Page

A React (Vite) landing page for the Campus Lost & Found platform, built for Northern University Bangladesh.

## Stack
- React 19 + Vite
- Plain CSS (design tokens in `src/index.css`)
- `lucide-react` for icons

## Getting started
```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Structure
```
src/
  components/
    Navbar.jsx / .css
    Hero.jsx / .css          # headline, stats, floating cards, search bar
    HowItWorks.jsx / .css    # 3-step process
    LatestReports.jsx / .css # recent report cards
    DropZonesAndSafety.jsx / .css  # drop-zone bar chart + safety rules
    FAQ.jsx / .css           # accordion
    CTA.jsx / .css
    Footer.jsx / .css
  data/
    mockData.js   # all sample/demo content lives here — swap for API calls later
  App.jsx
  index.css       # design tokens (colors, type, spacing) + base styles
```

All content is sample/demo data in `src/data/mockData.js`, matching the original mockup. Replace it with real API calls once the backend is ready.

