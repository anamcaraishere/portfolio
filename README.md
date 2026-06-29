# Tahseen Anam — Legal Portfolio

A multi-page static portfolio website (Home, About, Experience, Contact) styled for the legal profession.

## Structure
```
tahseen-portfolio/
├── index.html        # Home
├── about.html        # About
├── experience.html   # Experience
├── contact.html      # Contact
├── css/style.css
├── js/script.js
└── README.md
```

## Run locally
Open `index.html` in any browser, or serve the folder:
```
python3 -m http.server 8000
```
Then visit http://localhost:8000

## Deploy on GitHub Pages
1. Create a repo (e.g. `tahseen-portfolio`, or `<username>.github.io` for a root URL).
2. Push all files keeping the folder structure.
3. Settings → Pages → Source: Deploy from a branch → `main` / root → Save.
4. Live at `https://<username>.github.io/tahseen-portfolio/`.

## Notes
- The contact form uses a `mailto:` action. For inbox delivery, swap the form `action` to a Formspree endpoint and remove `enctype`.
