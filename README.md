# We One Aqua Center Website

Modern, responsive marketing site for the We One Aqua Center swim program. Built with semantic HTML, modular CSS, and vanilla JavaScript (ES modules). Includes landing, pricing, schedule, registration, and confirmation pages.

## Project structure

```
├── assets
│   ├── css
│   │   └── style.css
│   ├── img
│   │   ├── hero-wave.svg
│   │   ├── icon-*.svg
│   │   └── ...
│   └── js
│       ├── app.js
│       └── schedule-data.js
├── index.html
├── pricing.html
├── schedule.html
├── register.html
├── thank-you.html
└── README.md
```

## Editing schedule data

1. Open `assets/js/schedule-data.js`.
2. Each class is an object inside the `scheduleData` array with `id`, `level`, `location`, `day`, `time`, `instructor`, and `spots`.
3. Add, remove, or edit entries to update the available sessions. The schedule and registration form pull directly from this data.
4. Update the optional `locations` or `levels` arrays only if you need to enforce a specific order; they are auto-generated from the schedule entries by default.

Example:

```js
{
  id: 'B1',
  level: 'Beginner',
  location: 'North Pool',
  day: 'Mon',
  time: '5:00–5:45 PM',
  instructor: 'Maya',
  spots: 6
}
```

After editing, reload `/schedule.html` to see filters refresh automatically.

## Updating pricing content

Pricing copy lives in `pricing.html`. Each plan is represented by a `.pricing-card`. Adjust headings, descriptions, and pricing figures directly in the markup. Add a new card by duplicating an `<article class="pricing-card">` block.

## Changing the Formspree endpoint

The registration form posts to Formspree at `https://formspree.io/f/xbjvexample` (see the `action` attribute on the `<form>` element in `register.html`).

To use your own Formspree endpoint:

1. Create a new Formspree form and copy its endpoint URL.
2. Replace the value of the `action` attribute in `register.html`.
3. No further code changes are needed—the JavaScript submit handler will continue to serialize the form and handle the success/backup mailto flow.

## Deployment to GitHub Pages

1. Commit and push your changes to the `main` branch of this repository.
2. In GitHub, go to **Settings → Pages**.
3. Under “Build and deployment,” choose **Deploy from a branch**.
4. Select `main` as the branch and `/ (root)` as the folder.
5. Save. GitHub Pages will publish your site at `https://<username>.github.io/Codex-Playground/` (for this repo: https://avril2004.github.io/Codex-Playground/).

Changes typically go live within a couple of minutes. If you add new assets, make sure they are committed so Pages can serve them.

## Local development

No build step is required. Open `index.html` in a browser or use a simple HTTP server (e.g., `python -m http.server`) to preview. Because ES modules are used, serving files over HTTP avoids cross-origin restrictions.

## Accessibility & motion preferences

* Navigation is keyboard-friendly with focus outlines and ARIA labels.
* Smooth scrolling respects the user’s `prefers-reduced-motion` setting.
* Form validation provides inline feedback and ARIA live regions.

## Contact

Questions or suggestions? Email [hello@weoneaqua.ca](mailto:hello@weoneaqua.ca).
