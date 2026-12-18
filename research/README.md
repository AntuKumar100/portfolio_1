# Amartay Kumar Dhar

[Explore the portfolio](https://antukumar100.github.io/portfolio_1/research/) · [Research library](https://antukumar100.github.io/portfolio_1/research/#library) · [Projects](https://antukumar100.github.io/portfolio_1/research/#projects)

A static portfolio of applied statistics, public health research and data science. It runs in the browser with HTML, CSS, JavaScript, Canvas and SVG. All fonts and interactive figures are included.

## Running locally

Open `index.html` or run `python3 -m http.server 8000` from this folder and visit `http://localhost:8000/`. No build step or credentials are required.

## Keeping the site up to date

- Edit `assets/research.js` to add a study. Preserve each study’s unique ID so that shared links continue to work. Supported statuses are Published, Under review, Ongoing and Conference. Under review includes submitted manuscripts. Add a DOI, author list, venue and year when a manuscript is published.
- Choose a visual in the same file. The standard figures use bars, intervals or three interactive steps. The air quality, screening, explanation and forecasting studies have dedicated interactions in `app.js`.
- Edit `assets/projects.js` for projects, experience, recognition and service. Project entries list the ID, title, category, icon, tools, overview, narrative, repository names, optional demo URL and optional linked study ID.
- Replace the two public PDFs in `assets/` to update the CV and résumé. Keep correspondence, manuscript files, individual records and private contact details outside this folder.
- The hero animation lives in `art.js`. Theme tokens, responsive layout and reduced-motion styles are in `style.css`.

## Figure sources

The district explorer uses the study’s aggregate fitted estimates and 95% credible intervals for 2023–2025. The simplified district boundaries are from the Bangladesh Bureau of Statistics and OCHA, 2020. The explanation and field-check examples use fictional profiles. Published studies link to their sources. Findings for manuscripts under review are provisional.

Manrope and IBM Plex Mono are distributed with their font licenses in `assets/`.
