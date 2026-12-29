
# SmartNest

**Live Website:** [https://smartnest-lemon.vercel.app/](https://smartnest-lemon.vercel.app/)

SmartNest is a responsive smart home website designed to showcase connected devices and home automation solutions.

The project focuses on making everyday living smarter, simpler, and safer through modern smart home technology.

## Features

- Responsive website design for desktop, tablet, and mobile.
- English and Turkish language support.
- Smart device showcase:
  - Smart Lighting
  - Climate Control
  - Smart Security
  - Smart Appliances
- Smart automation program showcase:
  - Morning Routine
  - Away Mode
  - Good Night
- Contact form with EmailJS integration.
- Custom 404 error page.
- Responsive navigation with a mobile menu.
- SEO metadata and structured data.

## Pages

| Page | Description |
|---|---|
| `index.html` | Homepage and main features |
| `devices.html` | Smart home devices |
| `programs.html` | Home automation programs |
| `contact.html` | Contact form |
| `404.html` | Custom error page |

## Technologies

- HTML5
- CSS3
- JavaScript
- EmailJS
- SVG icons

## Project Structure

```text
SmartNest/
├── index.html
├── devices.html
├── programs.html
├── contact.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── llms.txt
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── images/
    └── icons/
```

## Running Locally

1. Install Node.js.
2. Open the project folder in a terminal.
3. Run:

   ```bash
   npx serve . -l 3000
   ```

4. Open `http://localhost:3000` in your browser.

## Contact Form

The contact form uses EmailJS to handle message submissions.

The EmailJS browser integration is configured in the project JavaScript. A valid EmailJS service and template are required for submissions to work.

## Languages

- English
- Turkish

## Deployment

SmartNest is deployed using [Vercel](https://vercel.com/).

**Live Website:** https://smartnest-lemon.vercel.app/

The website is automatically redeployed through Vercel whenever changes are pushed to the connected GitHub repository.

## Repository

The source code is hosted on GitHub.

**GitHub Repository:** https://github.com/LunaVoyage/SmartNest
