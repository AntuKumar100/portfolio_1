# Amartay Kumar Dhar

[Explore the portfolio](https://antukumar100.github.io/portfolio_1/research/) · [Technical skills](https://antukumar100.github.io/portfolio_1/research/#skills) · [Bangladesh MICS 2025](https://antukumar100.github.io/portfolio_1/research/#mics) · [Research library](https://antukumar100.github.io/portfolio_1/research/#library) · [Work experience](https://antukumar100.github.io/portfolio_1/research/#experience) · [Projects](https://antukumar100.github.io/portfolio_1/research/#projects) · [Recognition and service](https://antukumar100.github.io/portfolio_1/research/#service) · [Contact](https://antukumar100.github.io/portfolio_1/research/#contact)

A static portfolio of applied statistics, public health research and data science. It runs in the browser with HTML, CSS, JavaScript, Canvas and SVG. All fonts and interactive figures are included.

## Running locally

Open `index.html` or run `python3 -m http.server 8000` from this folder and visit `http://localhost:8000/`. No build step or credentials are required.

## Exploring the prints

Move the pointer across the infectious disease print, drag horizontally on a touch screen or use the arrow keys while the print has focus. Home returns the lens to the virus. A click or Enter opens the forecasting study. The other prints have a pause button and three selectable scenes. Motion stops offscreen and behind an open study. Reduced motion starts all four prints paused.

## Keeping the site up to date

- Edit the scene captions and skill examples in `selected.js`. Skill figures use the same district estimates and study results as the library. Keep the two river images aligned at 1480 × 898 when updating the lens artwork.

- Edit `assets/research.js` to add a study. Preserve each study’s unique ID so that shared links continue to work. Supported statuses are Published, Under review, Ongoing and Conference. Under review includes submitted manuscripts. Add a DOI, author list, venue and year when a manuscript is published.
- Choose a visual in the same file. The standard figures use bars, intervals or three interactive steps. The air quality, screening, explanation and forecasting studies have dedicated interactions in `app.js`.
- Edit `assets/projects.js` for projects. Project entries list the ID, title, category, icon, tools, overview, narrative, repository names, optional demo URL and optional linked study ID.
- Each role in the Work experience section of `index.html` has a permanent link, dates, a three-step illustration and related work. Keep the IDs when editing the text. The drawings use a single six-panel print, `assets/experience.webp`. The motion and playback controls live in `experience.js` and the layout in `experience.css`. The scenes pause offscreen and start still when visitors prefer reduced motion. Examples use fictional records and weights.
- Replace the two public PDFs in `assets/` to update the CV and résumé. Keep correspondence, manuscript files, individual records and private contact details outside this folder.
- The boat, birds, ripples, lamp dust and laptop trace are drawn in `art.js`. Each animated layer follows the dimensions of its illustration. The pause button controls both scenes, and visitors who prefer reduced motion start with a still frame. Theme tokens, responsive layout and reduced-motion styles are in `style.css`.

## Selected research

The infectious disease feature and its library filter share the four entries in `outbreakStudies` in `app.js`. Each link opens the original interactive study with its current publication status. The magnifying glass illustration opens the Bangladesh COVID-19 study. Titles use EB Garamond. Newsreader is retained for lettering inside the animated figures.

## Project illustrations

Each project has an illustrated preview and three selectable scenes in its detail view. Use the animation control above the gallery to pause the prints. The detailed view also has its own playback control. Previews stop when offscreen or behind an open dialog. Reduced motion starts playback paused.

The project ID in `assets/projects.js` connects each record to its artwork, scene text and drawing function in `project-prints.js`. The four six-panel WebP sheets are indexed left to right, top to bottom. The regression demonstration fits ordinary least squares and a median-slope line to moving illustrative points on a separate notebook print. All artwork is illustrative. The drawn district boundaries, charts and cells are not study measurements.

## About and recognition

The biography, degrees and recognition entries are in `index.html`. The campus portrait is a woodcut adapted from the author’s photograph. The two four-panel prints in `assets/recognition.webp` and `assets/service.webp` illustrate the awards, workshops and service roles. Their light ink accents are drawn in `about.js`. The portrait stays still. The gallery controls and motion preferences are independent of the banner.

## Contact

The paper boat on the Dhaka postage stamp echoes the river in the opening illustration. The short scene in `contact.js` runs only when the print enters view. The birds, reflections and postmark respect reduced motion. If clipboard access is unavailable, the email address is selected for manual copying. The email link and profile links work without JavaScript.

## Figure sources

The district explorer uses the study’s aggregate fitted estimates and 95% credible intervals for 2023–2025. The simplified district boundaries are from the Bangladesh Bureau of Statistics and OCHA, 2020. The explanation and field-check examples use fictional profiles. Published studies link to their sources. Findings for manuscripts under review are provisional.

EB Garamond, Newsreader, Manrope and IBM Plex Mono are distributed with their font licenses in `assets/`.


## Bangladesh MICS 2025

The illustrated collection links five studies from the same survey. The antenatal figure uses weighted service percentages, actual sample counts and adjusted estimates for two travel times. The pregnancy figure reports regional geometric means and 95% confidence intervals. Estimates for blood arsenic, cadmium and mercury remain provisional because of laboratory limitations.

The water and lead map uses the group assignments in `assets/clusters.js`. A district selection displays a group estimate. The website contains no participant records or precise household locations. The map, comparison charts and step diagrams are rendered in the browser. The opening illustration adapts a photograph of Amartay at his desk. Select the window or use **Look outside** to see the river landscape. Both scenes and the three research illustrations draw on Bengali relief printing.
