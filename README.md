# Loopdesk — SaaS product landing page

![Loopdesk at work: the hero, the feature grid, and the pricing toggle switching between monthly and yearly](docs/preview.gif)

A dark, conversion-focused landing page for a fictional customer-support product: hero, in-app preview, feature grid, pricing with a monthly/yearly toggle, testimonials, FAQ accordion and an email capture form.

**Live demo:** https://sabernasser-stack.github.io/loopdesk/

**This is a self-built demo.** Loopdesk is not a real company, the testimonials are written examples, and the signup form submits nothing.

## What it demonstrates

- A complete marketing page laid out with CSS Grid and Flexbox, no framework.
- A pricing toggle that swaps monthly and yearly prices from `data-` attributes.
- Native `<details>` FAQ accordion, keyboard accessible with no JavaScript.
- A simulated inbox preview built entirely in HTML and CSS, no screenshots.
- Form validation with inline feedback states.
- Responsive down to 360px: the app preview collapses, the nav becomes a sheet.
- Reveal-on-scroll with `IntersectionObserver` and a `prefers-reduced-motion` fallback.

## Tech

Plain HTML, CSS and JavaScript. Google Fonts (Inter) is the only external request.

## Run it

Open `index.html` in a browser, or:

```bash
python3 -m http.server 8080
```

## Structure

```
index.html
css/styles.css
js/main.js
```

## Author

**Eng Saber** — front-end developer and UI designer.

- Mostaql: https://mostaql.com/u/sabernasser
- Fiverr: https://www.fiverr.com/saber_nasser
- Freelancer: https://www.freelancer.com/u/sabernasser
- LinkedIn: https://www.linkedin.com/in/saber-nasser-b3685740b
