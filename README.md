# Roeun Phearom — Developer Portfolio

A responsive React + Vite + Tailwind portfolio combining the two supplied HTML designs with the previous portfolio starter. The portrait and profile details are taken from those files. Review time-sensitive details (especially student year) and contact information before publishing.

## Run locally

```bash
npm install
npm run dev
```

Build with `npm run build` and preview with `npm run preview`. Configure your static host to serve `index.html` for unknown paths so the 404 view can render.

## Customize

- `src/data/profile.js`: name, biography, photo, CV path, contact details, education, and profile cards. Place files in `public/` and use paths such as `/images/profile.jpg` or `/cv.pdf`. CV download appears when a path is configured.
- `src/data/skills.js`: add or edit skills. Set `level` to 0–100 to display and animate a progress bar; leave `null` to show learning status without making a proficiency claim.
- `src/data/projects.js`: the four projects are **example concepts, not completed work**. Replace them with real work, images, details, and URLs. Empty links are hidden; categories and tags power the filter.
- `src/data/certificates.js`: add real courses and certificates with optional credential links.
- `src/data/blogs.js` and `src/data/testimonials.js`: replace clearly labeled samples with your own content. Publish testimonials only with permission.
- `src/data/socialLinks.js`: add full URLs. Empty entries are hidden. The GitHub link and Telegram handle were included in the supplied portfolio; verify them before publishing.
- `src/components/Education.jsx`: customize goals or education presentation.
- `index.html`: update title, description and Open Graph tags. Set an absolute URL for the OG image when deploying.

The form validates input but does **not** send messages. Connect a backend or email service and replace the submit handler in `src/components/Contact.jsx` before enabling delivery. No CV file or project links were supplied; they are intentionally not fabricated.
