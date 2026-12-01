# appbrew Labs Website

The official company website for **appbrew Labs**, a digital product studio specializing in product strategy, UI/UX design, web development, and cloud-ready software solutions.

The website presents appbrew Labs' services and showcases two featured products:

- **SmartCare HMS** - A healthcare and hospital management platform
- **AusPlay** - A gaming and interactive entertainment platform

## Features

- Responsive desktop and mobile layout
- Product portfolio with live project links
- Interactive mobile navigation
- Animated project statistics
- Accessible semantic HTML structure
- Custom CSS illustrations and dashboard visuals
- Direct email contact links
- Smooth section scrolling

## Technologies

- HTML5
- CSS3
- JavaScript
- Google Fonts

No build tools or external JavaScript frameworks are required.

## Project Structure

```text
.
|-- index.html
|-- style.css
|-- script.js
|-- hms.png
|-- ausplay.png
`-- README.md
```

## Preview Locally

Run a local static server from the project directory:

```powershell
python -m http.server 4173
```

Then open:

```text
http://127.0.0.1:4173
```

## Featured Projects

### SmartCare HMS

Live project: https://hospitalmanager-beta.vercel.app/

SmartCare HMS demonstrates a hospital management system for patient care, clinical operations, pharmacy, laboratory workflows, and billing.

### AusPlay

Live project: https://ausplay.vercel.app/#games

AusPlay is an interactive gaming platform featuring games such as chess, draughts, golf, Ludo, polo, and snooker.

## Customization

### Website content

Edit the text, navigation links, projects, and contact details in `index.html`.

### Visual styling

Edit the CSS variables and component styles in `style.css`. The main theme colors are defined near the top of the file:

```css
--blue: #4655ff;
--blue-dark: #293be9;
--ink: #10203e;
--muted: #60708b;
```

### Interactions

Edit mobile navigation and animated statistics in `script.js`.

### Project images

The portfolio uses these local image assets:

- `hms.png`
- `ausplay.png`

Replace either file to update the corresponding project preview.

## Contact

The website directs project enquiries to:

```text
official.appbrew@gmail.com
```

## Deployment

This project can be deployed to any static hosting provider, including GitHub Pages, Vercel, or Netlify. Upload or connect the repository and set the deployment entry point to `index.html`.