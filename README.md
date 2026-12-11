# Immense App Website

Static product landing, pre-registration, and compliance website for **Immense** — a mobile fitness, nutrition, coaching, and social ecosystem application (`immense-app.com`).

## Pages & Features

- **Product Landing (`index.html`)**: Showcases the Immense mobile experience in Turkish, including workout mode, exercise library, nutrition tracking, coaching workflows, social discovery, performance summaries, app screen galleries, and a high-level platform overview.
- **Beta Pre-Registration & Contact**: Early-access registration form powered by the EmailJS Browser SDK (`@emailjs/browser` v4 via CDN) and a contact form that opens a pre-filled `mailto:` draft to `gizlilik@immense-app.com`.
- **Privacy Policy (`gizlilik.html`)**: KVKK-oriented privacy policy page intended for app users and Google Play Store listing requirements (`https://immense-app.com/gizlilik.html`).
- **Account Deletion (`account-deletion.html`)**: Public, login-free account deletion instructions and request form for Google Play Data Safety compliance (`https://immense-app.com/account-deletion.html`), supporting both EmailJS submission and a `mailto:` fallback.
- **UI Interactions (`script.js`, `style.css`)**: Custom dark theme using Manrope and DM Mono fonts, `IntersectionObserver`-based scroll reveal animations, and pointer-reactive hero tilt on fine-pointer devices.

## Tech Stack

- **Markup & Styling**: Semantic HTML5, CSS3 custom properties, Google Fonts (`Manrope`, `DM Mono`)
- **Scripting**: Vanilla JavaScript (`script.js`)
- **Form Delivery**: EmailJS Browser SDK v4 (loaded via jsDelivr CDN)
- **Hosting**: Static hosting with custom domain configured via `CNAME` (`immense-app.com`)

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── nextjs.yml
├── assets/
│   ├── immense/
│   │   ├── screens/
│   │   │   ├── exercise-content.jpg
│   │   │   ├── nutrition.jpg
│   │   │   ├── social-explore.jpg
│   │   │   ├── workout-mode.jpg
│   │   │   └── workout-summary.jpg
│   │   ├── immense-daily-loop-stage.png
│   │   ├── immense-hero-stage.png
│   │   ├── immense-product-showcase.png
│   │   └── immense-workout-stage.png
│   └── ss/
│       ├── 1.png ... 6.png
│       └── logo.png
├── CNAME
├── account-deletion.html
├── gizlilik.html
├── index.html
├── script.js
└── style.css
```

## Getting Started

This is a static HTML/CSS/JS site with no local build step or package installation required.

```bash
git clone https://github.com/caglarkc/immense-app-website.git
cd immense-app-website
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
