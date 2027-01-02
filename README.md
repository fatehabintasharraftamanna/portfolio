# Fateha Binta Sharraf Tamanna — Portfolio

A single-page personal portfolio introducing **Fateha Binta Sharraf Tamanna**, her skills, projects, research, education, certificates, and contact options. The design uses a dark premium palette with purple and green accents, responsive layouts, simple navigation, and reduced-motion support.

## Open the website

Open [`Fateha Binta Sharraf Tamanna (1).html`](./Fateha%20Binta%20Sharraf%20Tamanna%20(1).html) in a modern browser. No build step is required. The CV download is included at [`cv-fateha-binta-sharraf-tamanna.pdf`](./cv-fateha-binta-sharraf-tamanna.pdf).

## Features

- Home, About, Skills, Projects, Research, Education and Training, Achievements, Certificates, and Contact sections
- Responsive layout and mobile navigation
- Compact sun/moon toggle for Dark and Light themes, saved locally in the browser
- Small icon badges before skills and technologies
- Project summaries and certificate previews
- Project cards unfold upward as they enter view and lift on hover or keyboard focus
- Accessible contact form that validates fields and opens the visitor's email app; submissions are not stored by this website
- CV download, professional profile links, skip link, visible keyboard focus, and reduced-motion support
- Footer identifies this as the personal website of Fateha Binta Sharraf Tamanna

## Project documents

- [User Requirement Analysis](./docs/user-requirements.md)
- [Project Scope](./docs/project-scope.md)
- [Competitor and Reference Research](./docs/competitor-research.md)
- [Functional and Non-functional Requirements](./docs/functional-nonfunctional-requirements.md)
- [Software Requirements Specification](./docs/srs.md)
- [Information Architecture and Sitemap](./docs/information-architecture.md)
- [UI/UX Design Specification](./docs/ui-ux-design.md)
- [Technology Stack Decision](./docs/technology-stack.md)
- [Maintenance Guide](./docs/maintenance.md)

## Notes

This project is a static HTML website. The contact form uses a `mailto:` flow, so sending depends on the visitor having an email app configured. Google Fonts load from an external service. The portfolio content and CV should be reviewed before any public deployment. After the production hostname is known, use it to complete the canonical URL and sitemap.

Vercel can serve this static project from the repository root; [`vercel.json`](./vercel.json) rewrites the root URL to the existing portfolio page. No production build command is required.
