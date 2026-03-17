# web-elements-ref

## Project Overview
Interactive web UI element reference / glossary. A single-page site that showcases every common web design element — static and dynamic — with live demos, labels, descriptions, and copyable "prompt snippets" so non-developers can use precise frontend terminology when prompting AI to build web UIs.

## Tech Stack & Constraints
- **Pure HTML + CSS + vanilla JS** — no frameworks, no build tools
- Served from `docs/` for GitHub Pages
- CDN-only for any external libraries
- Mobile responsive, dark mode default
- Accent color: teal/cyan `#00bcd4`

## Directory Structure
```
docs/
├── index.html
├── assets/
│   ├── style.css
│   └── main.js
└── CNAME          (optional, custom domain)
```

## Page Layout
- **Fixed sidebar** (left, ~250px): category nav, collapsible, highlights active section via Intersection Observer
- **Main content** (right): scrollable sections with element demo cards
- **Mobile**: sidebar collapses to hamburger menu

## Element Card Structure
Each card contains:
1. Element name heading
2. Category badge
3. Live working demo
4. Description (what it is, when it's used)
5. "Copy Prompt Snippet" button → copies a ready-made prompt sentence to clipboard

## Element Categories
1. **Layout & Structure** — Header/Hero, Footer, Sidebar, Grid, Card, Modal, Drawer, Divider, Container, Sticky elements
2. **Navigation** — Navbar, Breadcrumbs, Tabs, Pagination, Hamburger menu, Dropdown menu, Mega menu, Back-to-top, Stepper
3. **Forms & Inputs** — Text input, Textarea, Select, Checkbox, Radio, Toggle, Slider, Date picker, File upload, Search bar, Validation states, Button variants
4. **Data Display** — Table, List, Badge/Tag/Chip, Avatar, Stat card, Timeline, Accordion, Carousel, Image gallery, Code block, Blockquote/Callout
5. **Feedback & Status** — Toast, Alert/Banner, Progress bar, Spinner, Skeleton screen, Tooltip, Popover, Empty state, Error page, Confirmation dialog
6. **Dynamic / Interactive** — Hover states, Click effects, Transitions, Scroll animations, Drag and drop, Infinite scroll, Typing indicator, Counter animation, Parallax, Dark/light toggle

## Prompt Snippet Format
> "Add a [element name] that [standard behavior/appearance]. It should [key interaction details]."

## Style Guidelines
- Background: `#0f0f0f`, text: `#e0e0e0`
- Card demos: subtle bordered containers
- Sidebar: semi-transparent dark, fixed left
- Accent: `#00bcd4` (teal/cyan)
- Smooth scroll, Intersection Observer for active sidebar tracking

## Conventions
- No TypeScript, no JSX — plain `.js` files
- No npm / node_modules
- CSS custom properties for theming
- Semantic HTML5 elements
- All interactive demos must be self-contained (no external dependencies beyond CDN libs)
