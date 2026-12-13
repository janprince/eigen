# Eigen website

A static company website for **eigenroot.com**, built with HTML, CSS and one small script. The site has no framework, build step, runtime dependencies, forms, analytics or external font requests.

## Deploy to Vercel

From this project directory, run:

```sh
npx vercel@latest --prod
```

Sign in if requested, create a new project and follow the prompts. The included `vercel.json` sets the output directory to `public` and disables build and install commands. No environment variables are required.

If importing a Git repository through the Vercel dashboard instead, choose **Other** as the framework preset, use `public` as the output directory, and leave the build and install commands empty. The repository root must contain `vercel.json` and the `public` folder.

Official reference: [Deploying from the Vercel CLI](https://vercel.com/docs/projects/deploy-from-cli).

## Connect eigenroot.com

1. In your Vercel project, open **Settings → Domains** and add `eigenroot.com` and `www.eigenroot.com`.
2. Copy the exact DNS values Vercel displays. The apex normally uses an A record and `www` a CNAME; use the project-specific values, not an IP copied from an old tutorial.
3. In Namecheap, open **Domain List → Manage → Advanced DNS**. The domain's nameservers were checked on 13 October 2026 and are `dns1.registrar-servers.com` and `dns2.registrar-servers.com`.
4. Update only conflicting website/parking records for `@` and `www`, then add any ownership-verification records Vercel requests. Preserve the existing MX email-forwarding records and email-related TXT records. Keep the current nameservers.
5. Wait for Vercel to report a valid configuration and issue the HTTPS certificate. Keep `www.eigenroot.com` as the primary production domain and configure `eigenroot.com` to redirect to it in Vercel’s Domains settings. Redirects are managed there; `vercel.json` intentionally has no host redirect to avoid conflicting rules.
6. Open both domains in a private/incognito browser window and confirm the website is visible without signing in. If authentication appears, review the project's Deployment Protection settings.

Official references: [Vercel custom domains](https://vercel.com/docs/domains/set-up-custom-domain) and [Namecheap DNS records](https://www.namecheap.com/support/knowledgebase/article.aspx/434/2237/how-do-i-set-up-host-records-for-a-domain/).

The domain is not connected merely by downloading or deploying this source package. DNS and certificate validation must complete before the custom domain is live.

## Preview locally

From the project root:

```sh
python3 -m http.server 3000 --directory public
```

Open `http://localhost:3000`. Use a local web server rather than opening the HTML directly, because asset URLs start at `/`.

## The design

Eigen stays black, white and silver, with one pink (`--hold`) for whatever holds steady: the still line in the hero, the payment GRID holds, what is live today. GRID's navy and amber appear only in GRID's own section, because the product brings its own colour.

- **The hero field** (`public/field.js`) is a lattice of arrows under a shear. Every arrow turns except the horizontal row, which is the shear's eigenvector. It sways once on load and then follows the pointer. With `prefers-reduced-motion` it stays still.
- **The arrow shape** is the middle bar of the Eigen logo. Buttons, the job diagram and the status markers use it too.
- **Type** is Manrope throughout, subset to Latin plus ₵.

## Edit the website

- Page copy: `public/index.html`. "Where GRID is today" and the two labels in the GRID section ("Live now", "Opening next in Accra") need updating when home services open.
- Colours, spacing, layout and type: `public/styles.css`.
- Privacy policy and 404: `public/privacy.html`, `public/404.html`. They share the same header and styles.
- Security headers and font caching: `vercel.json`. The Content-Security-Policy allows only this site's own files, so an inline `<style>`, an inline script or a third-party embed will be blocked until the policy changes.
- Share image: `public/assets/social-preview.png` (1200 × 630).

The email address `info@eigenroot.com` appears in the structured data, the contact link and the privacy policy. The copyright year is static.

## Assets and licensing

The wordmarks come from the supplied brand asset, recoloured to black and white on a transparent background; they have not been redrawn. The app screens come from GRID's store graphics and the photo from `grid-web`.

Manrope is self-hosted under the SIL Open Font License, included at `public/assets/fonts/OFL.txt`. Source: [Google Fonts Manrope](https://github.com/google/fonts/tree/main/ofl/manrope).

## Public information

The website displays the Eigen brand, the legal name EIGEN ROOT TECH LTD, Accra, Ghana, and the confirmed email address. It describes GRID and GRID Pro as they stood on 13 December 2026: bill payments and both Android apps live, home services not yet open. GRID's 15% fee is public on the GRID Pro store listing. Other private products, phone numbers, the premises address and registration documents are not included.
