# Fateha Binta Sharraf Tamanna — Portfolio

A responsive, single-page portfolio for presenting software projects, AI research, technical skills, education, achievements, certificates, and contact details to recruiters and collaborators.

## Project overview

| Item | Details |
| --- | --- |
| Application | Personal portfolio website |
| Primary audience | Recruiters, hiring teams, educators, and collaborators |
| Language | English |
| Frontend | React 19, TypeScript, HTML, CSS |
| Build tool | Vite |
| Motion | Framer Motion and CSS, with reduced-motion support |
| Icons | Inline SVG and Lucide React-ready icon package |
| Backend | None; the contact form opens a prefilled email draft |
| Hosting | Vercel-ready (`vercel.json`) |

## Features

| Feature | Description |
| --- | --- |
| Portfolio sections | Home, About, Skills, Projects, Research, Journey, Certificates, and Contact |
| Responsive navigation | Anchor navigation with a compact mobile menu and active-section state |
| Skill badges | Grouped technical and professional skills with visual icon badges |
| Project presentation | Keyboard-focusable project cards with scroll reveal and lift interaction |
| Theme switch | Dark and light themes; remembers the preference in browser storage |
| Certificate viewer | Opens certificate images in an accessible dialog |
| CV access | Downloadable PDF in the public asset directory |
| Contact | Validates the form and opens the visitor’s email application with a draft |
| Accessibility | Semantic sections, labels, keyboard controls, focus states, and reduced-motion support |
| Search metadata | Page description, Open Graph title/description/image, and `robots.txt` |

## Architecture

```mermaid
flowchart TD
  Visitor[Visitor] --> Browser[Web browser]
  Browser --> Index[index.html]
  Index --> React[React application]
  React --> App[Typed TypeScript interactions]
  React --> Markup[Portfolio section markup]
  React --> CSS[Responsive CSS and theme tokens]
  App --> Theme[Dark/light preference in localStorage]
  App --> Reveal[Navigation and project reveal]
  App --> Contact[Validated mailto draft]
  Markup --> Assets[CV, certificate images, and social links]
  Contact --> Email[Visitor email application]
  Browser --> Hosting[Vercel static hosting]
```

### Contact interaction

```mermaid
sequenceDiagram
  actor Visitor
  participant Site as Portfolio in browser
  participant Email as Email application
  Visitor->>Site: Fill and submit contact form
  Site->>Site: Validate required fields and email address
  Site->>Email: Open a prefilled mailto draft
  Email-->>Visitor: Review and send the message
```

## Source structure

```text
.
├── index.html                         # HTML document and SEO metadata
├── src/
│   ├── main.tsx                       # React entrypoint and TypeScript interactions
│   ├── site.html                      # Portfolio section markup
│   └── styles.css                     # Theme, layout, responsiveness, and motion
├── public/
│   ├── assets/                        # Open Graph image and certificate images
│   ├── project-demos/                 # Directly viewable project websites/previews
│   └── cv-fateha-binta-sharraf-tamanna.pdf
├── docs/                              # Requirement, scope, SRS, and design documents
├── package.json
├── tsconfig.json
└── vercel.json
```

## Run locally

Install Node.js 20.19+ or 22.12+, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173/`). To create and inspect a production build:

```bash
npm run build
npm run preview
```

## Deployment

The repository includes a GitHub Actions workflow for GitHub Pages and a Vercel configuration. GitHub Pages publishes the site from the `main` branch workflow; the site URL is shown below.

## Quality and constraints

- TypeScript and Vite production build provide compile-time and bundling checks.
- The contact form uses `mailto:` and does not store or transmit submissions through a project backend.
- External Google Fonts require an internet connection; local system fonts remain available as fallbacks.
- Update project descriptions and links in `src/site.html`; keep public image and document paths valid.
- Keep certificate images compressed and use descriptive alternative text when adding new ones.
- Set project card `View` links to a live website or a hosted project preview; do not point them to source repositories.

## Portfolio

[Portfolio](https://fatehabintasharraftamanna.github.io/portfolio/)
