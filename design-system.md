# Damietta Craft - Design System

## 1. Design Principles
*   **Spatial Confidence:** Replicate the showroom feel.
*   **Material Honesty:** Show real wood grain, real joints, real textures.
*   **Craft Pride:** "Handmade in Damietta, Egypt" is a globally recognized quality signal.
*   **Conversion Architecture:** Resolve trust issues and eliminate questions *on the Product Detail Page*.

## 2. Token System (tokens.css)
CSS Variables driving every layout, spacing, typography, and color decision. Fluid typography clamping used throughout.

## 3. Brand Personality Overrides
5 distinct CSS stylesheets overriding variables to completely change the mood without changing HTML:
*   `artisan-heritage.css` (Default)
*   `luxe-editorial.css`
*   `scandinavian-modern.css`
*   `mediterranean-warmth.css`
*   `bold-contemporary.css`

## 4. Required HTML Components
*   **Picture elements:** Required usage of `<picture>` with `source` for `avif` and `webp` over base `img`.
*   **Dimension Diagram:** Drawn using `<svg>`, strictly enforcing visual scale communication.
*   **Sticky Cart & Wishlist:** Using minimal vanilla JS in `main.js`.
*   **Arabic RTL Support:** `dir="rtl"` logical properties handled in `rtl.css`.
