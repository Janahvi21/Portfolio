# Janahvi Vishnu Loke — Developer Portfolio

A modern, responsive personal developer portfolio built with **HTML5**, **CSS3**, **Vanilla JavaScript**, **GSAP / ScrollTrigger**, and **Lucide Icons**. Designed for recruiters, hiring managers, internship providers, and collaborators, featuring a dark navy & electric violet glassmorphism aesthetic with optional light mode.

## Links

- **GitHub Profile:** https://github.com/Janahvi21
- **LinkedIn:** https://www.linkedin.com/in/janahvi-vishnu-loke-137016267?utm_source=share_via&utm_content=profile&utm_medium=member_android
- **Repository URL:** https://github.com/Janahvi21/Portfolio
- **Live Vercel URL:** *(Add your deployed Vercel URL after deployment)*

## Features

- Sticky glassmorphic navigation bar with active-section sliding underline, dark/light theme toggle, and responsive mobile drawer
- Hero section with portrait frame, animated violet border ring, floating glow, subtle interactive canvas particles, and social links
- About & Education timeline (`B.E. Computer Engineering` — University of Mumbai, `Diploma in Computer Engineering` — CGPA 7.9/10)
- Six-card Technical Skills grid (no fabricated proficiency percentages)
- Five Featured Projects verified against actual GitHub repositories:
  1. **SUREN** — Smart Urban Resource Exchange Network ([GitHub](https://github.com/Janahvi21/SUREN) | [Live Demo](https://suren-jet.vercel.app))
  2. **Kisan Saathi** — AI Farmer Support PWA ([GitHub](https://github.com/Janahvi21/kisan-saathi))
  3. **AI Study Assistant** — Generative AI Learning Platform ([GitHub](https://github.com/Janahvi21/ai-study-assistant-gemini))
  4. **Llama-Based AI Bot (Offline Chatbot)** — Local Flask + LangChain Ollama Chatbot ([GitHub](https://github.com/Janahvi21/offline-chatbot))
  5. **VeriSearchAI** — Autonomous Research & Fact-Verification Platform ([GitHub](https://github.com/Janahvi21/VeriSearchAI) | [Live Demo](https://veri-search-ai.vercel.app))
- Experience & Achievements (national-level hackathons & NEOFUTURE 2026 volunteering) paired with hexagonal Certification cards
- Contact section with copy-email, clickable `mailto:` and `tel:` links, resume download check, and honest validated contact form (never displays fake success messages)
- Accessibility & motion care: semantic HTML5, skip link, keyboard focus states, and `prefers-reduced-motion` support

## Technology Stack

- HTML5 & CSS3 (CSS Grid, Flexbox, Custom Properties, Glassmorphism)
- Vanilla JavaScript (ES6+)
- [GSAP 3.12.5](https://gsap.com/) & ScrollTrigger
- [Lucide Icons](https://lucide.dev/)
- Google Fonts (`Space Grotesk`, `Inter`)

## Folder Structure

```text
a-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── profile.jpg
│   └── projects/
├── assets/
│   ├── favicon.ico
│   └── resume.pdf        <-- Add your final resume PDF here
├── docs/
│   ├── deployment_guide.md
│   └── test_report.md
├── screenshots/
└── README.md
```

## Setup Before Publishing

1. **Add your Resume PDF:** Place your actual resume PDF at `assets/resume.pdf`. Until it is added, clicking Download Resume shows an honest notice instead of downloading a broken or fake file.
2. **Optional Contact Form Backend (Formspree):** Create a free form at [Formspree](https://formspree.io/), copy the endpoint URL, and paste it into `CONFIG.formspreeEndpoint` in [js/script.js](js/script.js). Until configured, submitting the form validates inputs and provides direct `Open Email App` and `Copy Message` actions instead of a fake success message.

## Local Development

Serve the folder locally with any static HTTP server:

```bash
# Python 3
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deployment (Vercel)

See [docs/deployment_guide.md](docs/deployment_guide.md) for step-by-step GitHub and Vercel static hosting instructions.
