# Feng-Chieh Ku

Personal site for [kunn0911.github.io](https://kunn0911.github.io/). The site uses plain HTML, CSS and JavaScript with no build step.

## Preview

Run `python3 -m http.server 3000` from the repository root. Visit `http://localhost:3000/` for the profile or `http://localhost:3000/portfolio/` for projects.

## Editing

- `index.html` contains the biography, featured project, education and research experience.
- `portfolio/index.html` lists projects. Keep each article’s ID stable for links to individual projects. The previous `projects.html` address redirects here.
- `publications.html` lists conference presentations.
- `Feng_Chieh_Ku_CV.pdf` is linked directly. The previous `cv.html` address redirects to the PDF.
- Keep the navigation and profile in sync across the three content pages. The shared styles and mobile menu behavior live in `styles.css` and `script.js`.
- `assets/` holds local illustrations and the portrait. The homepage and project page share `assets/billiards.mp4` (1080p H.264 with AAC audio) and the poster frame `assets/billiards.webp`. The UR7e project pairs `assets/ur7e-rule-based.mp4` (rule-based control) with `assets/ur7e.mp4` (robot learning). Each uses its matching WebP poster.

## Deployment

For GitHub Pages, select **Deploy from a branch** with the `main` branch and `/ (root)` folder.
