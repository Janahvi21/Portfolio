# Test Report — Janahvi Vishnu Loke Portfolio

> Only tests actually executed locally against `http://127.0.0.1:8123/` are marked **Pass**. Production-only and unconfigured items remain **Pending**. No Lighthouse scores are fabricated.

| # | Test Case | Expected Result | Status | Notes |
|---|---|---|---|---|
| 1 | Homepage loading | Page renders cleanly with all 6 sections and fonts | Pass | `HTTP 200 OK`; `Inter` and `Space Grotesk` webfonts loaded cleanly |
| 2 | Navigation functionality | Sticky navbar links scroll smoothly & highlight active section | Pass | All 7 nav targets (`#home`, `#about`, `#skills`, `#projects`, `#experience`, `#certifications`, `#contact`) present and interactive |
| 3 | Mobile hamburger menu | Opens/closes smoothly on narrow viewports with centered icon | Pass | Fixed `.hamburger` flex centering; verified closed 3-bar icon, open `X` icon, and crisp menu backdrop at `390x844` |
| 4 | Responsive layout | No horizontal scroll at desktop, tablet, and mobile widths | Pass | Verified `width: 375.2px <= 390px` at `390x844` mobile viewport; desktop checked at `1440x900` |
| 5 | Email link | `mailto:janahviloke7265@gmail.com` + copy button work | Pass | Verified in Hero & Contact; copy button displayed confirmation toast |
| 6 | Phone link | `tel:+919404170795` clickable link present | Pass | Verified in Contact section |
| 7 | LinkedIn link | Opens Janahvi's LinkedIn profile in a new tab with `noopener noreferrer` | Pass | Verified `href` and safe attributes in Hero & Contact |
| 8 | GitHub profile link | Opens `https://github.com/Janahvi21` in a new tab | Pass | Verified in Hero & Contact |
| 9 | Project repository links (all 5) | SUREN, Kisan Saathi, AI Study Assistant, Offline Chatbot, VeriSearchAI link accurately | Pass | All 5 GitHub `href` URLs verified; Project 04 accurately describes the Flask + LangChain Ollama bot |
| 10 | Live Demo links (SUREN & VeriSearchAI) | Both return HTTP 200 and open cleanly in new tabs | Pass | `https://suren-jet.vercel.app` & `https://veri-search-ai.vercel.app` verified HTTP 200 and wired cleanly |
| 11 | Resume download | Downloads `assets/resume.pdf` once uploaded; shows honest notice if missing | Pending | Honest toast verified when missing; final `assets/resume.pdf` still needs to be placed by owner |
| 12 | Profile photograph loading | Exact uploaded photo `images/profile.jpg` loads cleanly as a 1:1 circle | Pass | Verified exact `360x360` ring on desktop & `245x245` ring on mobile after CSS fix |
| 13 | Contact form validation | Validates Name, Email, Message; never shows fake success message | Pass | Empty submit shows inline errors; valid submit shows honest Formspree-unconfigured notice with `Open Email App` + `Copy Message` (Formspree endpoint pending) |
| 14 | Theme toggle | Switches cleanly between dark and light themes | Pass | Verified dark → light → dark across Hero, Projects, and Contact |
| 15 | Browser console | Zero uncaught JavaScript errors or unexpected 404s | Pass | Zero console errors on reload; only expected `HEAD /assets/resume.pdf` 404 when clicking Resume |
| 16 | HTTPS (Production) | Valid HTTPS on live Vercel URL | Pending | Awaiting Vercel deployment |
| 17 | Lighthouse Performance | Measure in Chrome DevTools / PageSpeed on deployed URL | Pending | Not yet measured |
| 18 | Accessibility | Automated Lighthouse audit on deployed URL | Pending | Semantic HTML, skip link, ARIA states, alt text, and `prefers-reduced-motion` implemented |
| 19 | SEO | Automated Lighthouse audit on deployed URL | Pending | Meta description, Open Graph tags, heading hierarchy, and `assets/favicon.ico` implemented |
