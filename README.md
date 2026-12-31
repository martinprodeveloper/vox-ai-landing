# Vox AI — landing page

Static website for the Vox AI app: home page, privacy policy, terms and
conditions, support and account deletion. HTML and CSS, with one small script
for page transitions. No build step and no backend; the only external
request loads the fonts from Google Fonts.

## Structure

```text
.
├── index.html, privacy.html, terms.html,     English (default)
│   support.html, delete-account.html
├── es/                                       Spanish, same five pages
├── css/
│   ├── main.css          entry point of the site styles
│   ├── theme.css         colors, fonts and sizes
│   ├── base.css          base page styles
│   ├── utilities.css     reset and layout utilities
│   └── components/       one file per component
├── js/page-transition.js
└── assets/               app screenshot, robot image and store icons
```

## Preview

Open `index.html` in a browser.

## Editing

- Change every text in both languages.
- A new utility class in the HTML must be added to `css/utilities.css`.
- The App Store button has no link yet; add it once the iOS app is published.

## License

Copyright (C) 2026 Pedro Martin Estupiñan Medina.

Licensed under the GNU Affero General Public License v3.0. See [LICENSE](LICENSE).
