# Fieldwork design notes

Reviewed on December 1, 2026. The v0 sample is the first five cards in the public [Top gallery](https://v0.app/templates/top) after the featured carousel. The Vercel gallery does not display clone counts, so the other five are official, widely surfaced Next.js starters selected for recognizable end-user flows. The Vercel selection is a design comparison rather than a usage ranking.

| Gallery | Template | What reads in the preview |
| --- | --- | --- |
| v0 | Financial Dashboard | Balance, recent transactions, and scheduled items establish the product with realistic data and a clear reading order. |
| v0 | Futuristic Dashboard | Four big metrics and dark panel edges make the system overview legible even as the surrounding data gets dense. |
| v0 | Restaurant POS | Product photos and a populated order show the input and the result in one frame. The checkout button is easy to spot. |
| v0 | Creative Agency Portfolio | A large headline, a single colorful object, and quiet navigation tell the whole story at thumbnail size. |
| v0 | Financial Dashboard – Functional | The light surface, bold balance, and dark action row establish a hierarchy without relying on decorative color. |
| Vercel | [Vercel Shop](https://vercel.com/templates/next.js/vercel-shop) | Product silhouettes and generous white space communicate a storefront before any small text is read. |
| Vercel | [Chatbot](https://vercel.com/templates/next.js/chatbot) | A real prompt and weather response explain the app in one interaction. |
| Vercel | [Next.js SaaS Starter](https://vercel.com/templates/next.js/next-js-saas-starter) | The headline lands first, the shell example gives it substance, and orange anchors the accent. |
| Vercel | [Supabase Starter](https://vercel.com/templates/next.js/supabase) | One short name and an inset live screen give the thumbnail two easy entry points. |
| Vercel | [Portfolio Starter Kit](https://vercel.com/templates/next.js/portfolio-starter-kit) | A finished homepage with dates, titles, and generous margins sets expectations directly. |

The clearest covers show a populated product and its main action. One large visual or typographic anchor survives the crop, and the surrounding navigation and borders remain quiet. For Fieldwork, the actual catalog is the cover. The feature photo and workshop title anchor the frame. The next three events show available, last-seat, and sold-out states at a glance.

The live [VibeRaven homepage](https://viberaven.dev/) and the founder's design memories guided the treatment. The masthead is compact, headings are tightly tracked, and small operational details use IBM Plex Mono alongside Schibsted Grotesk. Fieldwork uses warm paper and white cards by default, with matte `#111` and `#1a1a1a` surfaces in dark mode. Color is used for availability and the photography. The featured image gets a single reveal and subtle hover movement, with reduced-motion support.
