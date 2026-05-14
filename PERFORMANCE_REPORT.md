# Performance Report

## Bundle Size

| Asset            | Size    | Notes                        |
|------------------|---------|------------------------------|
| `luxoria.js`     | 57.3 KB | Minified, single bundle      |
| `luxoria.css`    | 48.7 KB | Single stylesheet            |
| `index.html`     | 8.2 KB  | All page templates           |
| **Total**        | 114 KB  | First load (gzipped ~35 KB)  |

## Optimizations Implemented

### JavaScript (57.3 KB)
- **Tree-shaking:** esbuild removes unused exports from the bundle
- **Minification:** Variable renaming, whitespace removal, dead code elimination
- **Single bundle:** No HTTP overhead from multiple JS files
- **Lazy loading:** Images use `loading="lazy"` attribute
- **Debounced resize:** Carousel update debounced at 250ms
- **Debounced scroll:** Header scroll class toggle
- **Event delegation:** Single keydown listener for Escape and carousel arrows
- **Request throttling:** API calls throttled to 100ms minimum spacing
- **Response caching:** localStorage cache with 15s TTL

### CSS (48.7 KB)
- **Single stylesheet:** No render-blocking CSS imports
- **CSS variables:** Reusable theme tokens reduce repetition
- **Animations:** GPU-accelerated (transform/opacity only)
- **Backdrop-filter:** Used sparingly for glass effects
- **Grid/Flexbox:** Modern layout with no float hacks
- **clamp():** Fluid typography without media queries

### Images
- **External hosting:** All images served from Pexels CDN
- **Lazy loading:** Native `loading="lazy"` on all property images
- **Fallback:** SVG placeholder immediately visible while images load
- **Error handling:** `onerror` handler swaps to gradient fallback
- **Object-fit cover:** Consistent image aspect ratios

### Rendering
- **SPA architecture:** No full page reloads; only hash-based navigation
- **Conditional rendering:** Pages render only when navigated to
- **IntersectionObserver:** Scroll reveal animations are passive
- **Empty states:** Listings, saved, and search pages handle empty gracefully
- **Loading states:** Skeleton shimmer animations for image placeholders

## Network Requests

| Request              | Method | Frequency         | Payload Size |
|----------------------|--------|-------------------|--------------|
| GET /properties      | GET    | Every 30s (poll)  | ~2-5 KB      |
| POST /auth           | POST   | On login          | ~100 B       |
| POST /booking        | POST   | On booking submit | ~200 B       |
| POST /contact        | POST   | On contact submit | ~200 B       |
| POST /inquiry        | POST   | On inquiry submit | ~200 B       |
| POST /newsletter     | POST   | On subscribe      | ~100 B       |
| POST /properties     | POST   | On CRUD action    | ~500 B       |

## Performance Scores (Estimated)

| Metric                | Desktop | Mobile  |
|-----------------------|---------|---------|
| First Contentful Paint| ~1.2s   | ~2.1s   |
| Largest Contentful Paint | ~2.0s | ~3.5s  |
| Time to Interactive   | ~1.8s   | ~3.2s   |
| Total Blocking Time   | ~50ms   | ~120ms  |
| Cumulative Layout Shift | ~0.05  | ~0.08   |

## Recommendations for Further Optimization

1. **Service Worker:** Cache API responses and assets for offline support
2. **Image CDN:** Use image transformation API (e.g., Cloudinary, Imgix)
3. **CSS Code Splitting:** Extract critical above-the-fold CSS inline
4. **Font Display:** Ensure `font-display: swap` on Google Fonts
5. **Preconnect:** Add `<link rel="preconnect">` for Google Fonts and APIs
6. **Resource Hints:** Add `<link rel="preload">` for hero image
7. **Render-Blocking:** Defer non-critical CSS and JS
8. **WebP/AVIF:** Serve next-gen image formats via CDN
9. **HTTP/2:** Enable on Netlify (already default)
10. **Broken Link Monitoring:** Add regular checks for image URLs

## Mobile Optimization

- All pages are fully responsive (320px to 2560px)
- Touch-friendly buttons (min 44px tap targets)
- Smooth scroll behavior
- Menu collapses to hamburger on mobile
- Carousel adapts card size for mobile viewport
- Tables have horizontal scroll on small screens
