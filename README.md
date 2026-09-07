# 🍨 Kreamy Scoops — Website Clone

A responsive, multi-page static website clone for **Kreamy Scoops**, a Halal ice cream shop based in Houston, TX. Built with plain HTML, CSS, and vanilla JavaScript (Bootstrap-assisted), showcasing the brand's menu, story, franchise opportunities, and blog content.

**Live Demo:** [creamyscoop-clone.netlify.app](https://creamyscoop-clone.netlify.app/)
<img width="1903" height="951" alt="image" src="https://github.com/user-attachments/assets/9ab37f28-3401-4020-9a8d-570b5d9649c1" />


---

##  Pages

| File | Description |
|---|---|
| `index.html` | Home page — hero banner, highlights, featured content |
| `aboutus.html` | About Us — brand story, intro video, working hours |
| `menu.html` | Full menu with category navigation (Ice Creams, Peshawari, Rolled, Kulfis, Falooda) |
| `shop.html` | Single product page with reviews section |
| `franshise.html` | Franchise information, benefits, and inquiry form |
| `blog.html` | Blog listing with paginated article cards |
| `contact.html` | Contact details, hours, and embedded Google Map |

##  Project Structure

```
├── index.html
├── aboutus.html
├── menu.html
├── shop.html
├── franshise.html
├── blog.html
├── contact.html
├── style1.css          # Menu page & wave-hero specific styles
├── css/
│   └── style.css        # Main global stylesheet (site-wide)
├── javascript/
│   └── script.js         # Hamburger nav, AOS init, interactions
├── assets/                # Images, logos, product photos
├── robots.txt
└── sitemap.xml
```

>  Note: `css/style.css`, `javascript/script.js`, and the `assets/` folder are referenced across every page but were not included in this upload — they'll need to be added for the site to render correctly.

##  Features

- Responsive hamburger navigation with slide-out dashboard menu
- Custom CSS "wave hero" section with sprinkle-pattern overlay on every inner page
- Sticky category navigation on the Menu page for quick section jumps
- AOS (Animate On Scroll) library integration for scroll animations
- Embedded Google Maps on the Contact page
- Franchise inquiry form and product review form (front-end only, no backend wired up)
- Blog grid with pagination UI
- SEO basics: `robots.txt` and `sitemap.xml` included

##  Tech Stack

- **HTML5** — semantic page structure
- **CSS3** — custom styling (`style1.css`, `css/style.css`) with CSS variables and `mask`/`clip-path` wave effects
- **Bootstrap 5.3.8** — layout/utility helpers (via CDN)
- **Font Awesome 6.4.2 / 7.4.2** — icons (via CDN)
- **Google Fonts** — `Tagesschrift` display font
- **AOS 2.3.1** — scroll animation library (via CDN)
- **Vanilla JavaScript** — nav toggle, animation init

##  Getting Started

This is a static site — no build step required.

1. Clone or download this repository.
2. Make sure the `assets/`, `css/`, and `javascript/` folders are present alongside the HTML files.
3. Open `index.html` directly in a browser, **or** serve it locally:


