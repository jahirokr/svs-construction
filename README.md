# SVS Construction & Consultancy Website

A static HTML/CSS/Vanilla JS website decoupled into JSON content files (`/content/`) so that all text and images can be edited by a non-technical client using **Pages CMS** and hosted for free on **GitHub Pages**.

## Project Structure

- `index.html` — Page structure and lightbox modal container
- `styles-blue.css` — Original luxury gold & royal-blue styling (unchanged)
- `script.js` — Fetches `/content/*.json`, renders all sections, initializes sliders/observers/cursor, and powers the project gallery lightbox
- `content/` — Editable JSON content files:
  - `site.json` (navbar, contact, social links, animated stats counter, footer)
  - `hero.json` (hero slides)
  - `about.json` (about section & feature cards)
  - `services.json` (9 service cards)
  - `projects.json` (featured projects with cover image, grid size, and `galleryImages` array)
  - `testimonials.json` (client reviews)
  - `why-us.json` (work strategy & core values)
- `assets/uploads/` — Media folder for images uploaded through Pages CMS
- `.pages.yml` — Pages CMS configuration mapping all JSON fields to user-friendly form inputs

## Deploying to GitHub Pages

1. Push this repository to GitHub (e.g. `main` branch).
2. Open the repository **Settings** → **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select your branch (e.g. `main`) and folder **`/ (root)`**, then click **Save**.
5. GitHub will publish your site at `https://<username>.github.io/<repo-name>/`.

## Connecting Pages CMS (Free Git-Based CMS)

1. Go to [https://pagescms.org](https://pagescms.org) and sign in with your GitHub account.
2. Select this repository and branch (`main`).
3. Pages CMS will automatically detect `.pages.yml` and display all editable sections in the sidebar:
   - **Site Settings & Contact**
   - **Hero Slider**
   - **About Section**
   - **Services**
   - **Featured Projects** (supports drag-and-drop image uploads into `assets/uploads/` and repeatable gallery images for the lightbox)
   - **Testimonials**
   - **Why Choose Us**
4. Any change saved in Pages CMS commits directly to GitHub and automatically updates your live GitHub Pages site within a minute.

## Local Preview

Because `script.js` uses `fetch('content/*.json')`, preview the site using a local HTTP server instead of opening `index.html` directly via `file://`:

```bash
npx serve .
```

or with Python:

```bash
python -m http.server 8000
```
