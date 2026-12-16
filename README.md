# Nucsen — Industrial Panel Meter & Signal Transmitter

A clean, industrial, minimalist **B2B static website** for Nucsen, a leading supplier of industrial panel meters and signal transmitters.

Built with **pure HTML + Tailwind CSS (CDN) + vanilla JS** — no build tools, no heavy frameworks. Open `index.html` directly in a browser to preview.

---

## ✨ Features

- **6 fully-built pages**: Home · Products · Product Detail · About · Contact · Download
- **Responsive**: mobile-first, works on desktop, tablet, and phone
- **Professional B2B styling**: white + dark gray + accent blue industrial palette
- **SEO-ready**: unique `<title>`, meta description, Open Graph tags per page
- **Sticky header** with subtle shadow on scroll
- **Mobile hamburger navigation** with animated drawer
- **Scroll reveal** animations (IntersectionObserver)
- **Smooth scrolling** between anchors
- **Product cards** with image placeholders marked for easy replacement
- **Static inquiry form** (front-end only — no backend wired)
- **Datasheet download list** (placeholder links)
- **Favicon** (SVG, replaceable)
- **Well-commented CSS & JS** for fast customization

---

## 🗂️ Project Structure

```
nucsen/
├── index.html               # Home
├── products.html            # All product categories
├── product-detail.html      # Template — one product spec page
├── about.html               # Company / 20 years / OEM-ODM
├── contact.html             # Form / email / WhatsApp / address
├── download.html            # Datasheet list
├── assets/
│   ├── css/style.css        # Custom overrides & utilities
│   ├── js/main.js           # Sticky header · nav · reveal · form
│   └── images/favicon.svg   # Replace with your brand mark
├── .gitignore
└── README.md
```

---

## 🚀 Preview

Because Tailwind is loaded from the CDN, you can **open any `.html` file directly** in your browser.

Optionally, serve locally for correct relative-path behavior:

```bash
# Python 3
python -m http.server 8080

# Node.js (if installed)
npx serve .
```

Then visit `http://localhost:8080`.

---

## 🛠️ Customization

### 1. Replace images
All product & hero images currently use **placeholders** (either dashed-border boxes or Unsplash demo URLs). Search for these markers and swap in your real photos:

| Keyword | Purpose |
|---|---|
| `<!-- REPLACE: hero image -->` | Homepage hero background |
| `<!-- REPLACE: product photo -->` | Every product card & detail page |
| `<!-- REPLACE: factory photo -->` | About page factory image |
| `<!-- REPLACE: company logo -->` | Header & footer logo |

Recommended image size for product photos: **800×600 px** (4:3).

### 2. Change brand colors
Edit the CSS variables at the top of `assets/css/style.css`:

```css
:root {
  --nucsen-primary: #1e3a8a;   /* deep blue */
  --nucsen-accent:  #2563eb;   /* accent   */
  --nucsen-cta:     #0ea5e9;   /* hover    */
  --nucsen-dark:    #111827;   /* near-black */
}
```

### 3. Company info
Search and replace:
- `Nucsen` → your brand
- `contact@nucsen.com` → your email
- `+86-xxx-xxxxxxx` → your phone / WhatsApp
- `Shenzhen, China` → your address

### 4. Tailwind configuration
The CDN build (`play.tailwindcss.com`) already covers the design. If you need custom breakpoints or fonts later, run:

```bash
npm install -D tailwindcss
npx tailwindcss init
```

...and switch the CDN link for a compiled `tailwind.css`.

### 5. Wire up the contact form
`assets/js/main.js` contains a simulated submit handler. Point it at your backend or a form service like [Formspree](https://formspree.io), [Getform](https://getform.io), or [Netlify Forms](https://docs.netlify.com/forms/setup/).

---

## 📦 Pages

| Page | File | Highlights |
|---|---|---|
| Home | `index.html` | Hero banner, company brief, 7 product category tiles, 4 advantages, CTA |
| Products | `products.html` | Full category grid with short specs & "View Details" button |
| Product Detail | `product-detail.html` | Spec table, applications, features, datasheet download placeholder |
| About | `about.html` | 20-year story, factory capacity, OEM / ODM / private-label services |
| Contact | `contact.html` | Inquiry form, email, WhatsApp, physical address, map placeholder |
| Download | `download.html` | Datasheet list by category with version & date |

---

## 🧩 Tech Stack

| Layer | Choice |
|---|---|
| Markup | HTML5 semantic (`header`, `section`, `article`, `footer`) |
| Styling | Tailwind CSS 3 (CDN) + custom CSS variables |
| Behavior | Vanilla JS (no framework) |
| Icons | Inline SVG (no external icon font) |
| Fonts | Inter via Google Fonts |

---

## 📄 License

For internal use by Nucsen. Customize freely for deployment.
