# SINHAURA TRAVELS — Website Maintenance & Free Publishing Guide

This website is built with zero-build static HTML5, CSS3, and vanilla JavaScript so it loads rapidly, requires no paid themes or paid hosting, and can be published for free on any static host with a free subdomain.

## Recommended Free Hosting Options (Free Subdomain, No Paid Plan Required)

1. **Netlify Drop (Fastest — 1 minute, no CLI needed)**
   - Visit https://app.netlify.com/drop
   - Drag and drop this entire project folder (`my/` containing `index.html`, `css/`, `js/`, `assets/`).
   - Netlify assigns a free `*.netlify.app` subdomain immediately (you can customize the site name, e.g., `sinhauratravels.netlify.app`).

2. **Cloudflare Pages (Free `*.pages.dev` subdomain)**
   - Log into Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Upload Assets.
   - Upload this project folder directly.

3. **GitHub Pages (Free `*.github.io` subdomain)**
   - Upload these files to a public repository and enable **Settings -> Pages -> Deploy from branch (`main` / root)**.

## Enquiry Form Activation (First Submission)

- The **Plan Your Trip** form sends enquiries directly to `sinhauratravels@gmail.com` via FormSubmit (`https://formsubmit.co/ajax/sinhauratravels@gmail.com`), plus includes a one-click **Send Enquiry on WhatsApp** button (`+94 70 100 1078`).
- **Important one-time step:** After publishing the site, submit one test enquiry on the live URL. FormSubmit will send a one-time activation confirmation email to `sinhauratravels@gmail.com`. Click **Confirm** in that email, and all future enquiries will arrive directly in your inbox.

## Easy Content Updates

- **Social Media Links:** In `index.html`, update the `href` URLs for Facebook, Instagram, and TripAdvisor in the Contact section and Footer once your official pages are live.
- **Guest Reviews:** When genuine guests send feedback and photos, replace the placeholder `.review-slot` cards in `index.html` under `#guest-reviews`.
- **Destinations / Services / Experiences:** Edit `js/data.js` to add or update descriptions, attractions, or photographs.
