# Feng-Chieh Ku

Personal site for [kunn0911.github.io](https://kunn0911.github.io/). The site uses plain HTML, CSS and JavaScript with no build step.

## Preview

Run `python3 -m http.server 3000` from the repository root. Visit `http://localhost:3000/` for the profile or `http://localhost:3000/portfolio/` for projects.

## Editing

- `index.html` contains a short biography and academic presentations with links to the related projects.
- `portfolio/index.html` lists projects. Keep each article’s ID stable for links to individual projects. The previous `projects.html` address redirects here.
- `publications.html` lists conference presentations.
- `Feng_Chieh_Ku_CV.pdf` is linked directly. The previous `cv.html` address redirects to the PDF.
- Keep the navigation and profile in sync across the three content pages. The shared styles and mobile menu behavior live in `styles.css` and `script.js`.
- `assets/` holds the portrait, profile icons and project videos. Each MP4 has a matching WebP poster taken from the video.
  - The homepage and project page share `billiards.mp4`.
  - The UR7e project pairs `ur7e-rule-based.mp4` (rule-based control) with `ur7e.mp4` (robot learning).
  - The Latent Action Space (LAS) project uses `las.mp4`.
  - The HuroCup project shows the Marathon and Sprint events in `hurocup-marathon.mp4` and `hurocup-sprint.mp4`.

## Deployment

For GitHub Pages, select **Deploy from a branch** with the `main` branch and `/ (root)` folder.
