# Practical 5 — Product Directory

Week 6 React exercise. The components display the six supplied products, a beauty-only list, an alphabetical list and product statistics.

## Run

From this folder:

```bash
npm install
npm run dev
```

Open the URL printed by Vite. Use `npm run build` to check the production build.

## Files

- `App.jsx`: product data and the three page sections.
- `Header.jsx`: title and navigation links.
- `ProductCard.jsx`: title, stock and category/low-stock badges.
- `ProductList.jsx`: keyed cards or an empty-list message.
- `ProductStats.jsx`: totals and beauty percentage.

The supplied `App.css` and sample data are unchanged. This follows the Product Directory sheet bundled inside week06.zip. The separate User Directory sheet describes a different version of the exercise.

Both optional extensions are included. With the supplied data the statistics are 6 total, 4 beauty, 2 low-stock and 67% beauty.

## Checks

The production build and React server-render checks passed on 4 December 2026. Browser layout, console output and keyboard interaction still need checking locally. The navigation links use the required placeholder href="#".

## Assistance

This revision was prepared with ChatGPT assistance. Review and adapt it, and acknowledge the assistance using the format required by the subject. Do not claim checks or edits that you have not performed.
