# Technology Stack Selection

## Chosen Stack

| Layer | Selection | Reason |
|---|---|---|
| Frontend | HTML5 | The current portfolio is a static, single-page site; semantic HTML supports the required sections without a build pipeline. |
| Styling | CSS3 | Responsive layout, theme variables, component styles, hover states and reduced-motion support are implemented directly in CSS. |
| Animation | CSS transitions/keyframes and IntersectionObserver | Suitable for the small set of reveal and illustration interactions without adding a large runtime. |
| Icons | Inline SVG | The existing illustrations and simple link arrows are vector-based and remain sharp at all sizes. |
| Backend | None | Portfolio content is static; no admin or message storage is required. |
| Contact form | Browser validation + `mailto:` | It opens a message draft in the visitor's configured email app and stores no submissions. |
| Version control | Git | The folder needs a local Git repository and GitHub remote before publishing. |
| Hosting | Vercel static hosting | Suitable for a static HTML/CSS/JS project; domain and repository connection remain to be configured. |

React, Tailwind CSS, Framer Motion and Lucide React were provided as suggested options. The existing project already delivers the requested portfolio features with a small static stack, so adding a framework/build pipeline is not required for this version.
