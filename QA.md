# Website verification

Checked on 13 December 2026 against a local HTTP server serving `public`.

- No horizontal overflow or clipped text on any page at 320, 360, 414, 620, 768, 861, 1024, 1101, 1280 and 1440px. Layouts reviewed by eye at 375, 768, 1024, 1200, 1440 and 1920px.
- The hero field sways on load, follows the pointer, and is still under reduced motion.
- No console errors. All in-page links resolve and every image has alt text.
- The Content-Security-Policy in `vercel.json` was applied locally with no blocked resources.
- Both Google Play listings and grid.com.gh respond.

## Facts checked

- Bill payments on, home services off: `GET https://grid-api.eigenroot.com/api/v1/app-config`.
- Networks, billers, the three-nearest dispatch, held payments and refunds: `Grid.API/docs`.
- GRID Pro's 15% fee: its Google Play listing.

## After deploying

Check both domains, the apex-to-www redirect, HTTPS and `/privacy` in a private window.
