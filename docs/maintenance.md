# Maintenance & Updates

## Routine update steps

1. Add a project with a clear name, one or two sentences describing the problem, the owner's contribution, technologies and working links.
2. Add or revise skills only when supported by current project or experience evidence.
3. Replace the local CV file when a new approved version is ready; keep the download filename and HTML link in sync.
4. Add certificates and screenshots as optimized image assets under `assets/`; use descriptive alt text and lazy loading for below-the-fold images.
5. Recheck section anchors, social links, mobile layout, theme modes, contact flow and keyboard navigation after edits.
6. Update the page title/description and social preview when the portfolio's focus changes.
7. After the production hostname is known, add the absolute sitemap URL and canonical/social image URLs, then verify the deployed site over HTTPS.

## Current implementation notes

- Main portfolio content is in `Fateha Binta Sharraf Tamanna (1).html`.
- Certificate images are local WebP assets in `assets/certificates/` and load lazily.
- The form opens the visitor's default email application; it does not store messages.
- The CV is `cv-fateha-binta-sharraf-tamanna.pdf`.
- Domain, GitHub remote, deployment and automated CI are not yet configured.
- A production sitemap needs the final public hostname; do not publish a placeholder URL.
