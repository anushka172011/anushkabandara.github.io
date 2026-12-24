# E.G.A.S. (Anushka) Bandara: Academic Portfolio

Personal academic website of **E.G.A.S. (Anushka) Bandara**, Research Engineer at the Multidisciplinary AI Research Centre (MARC), University of Peradeniya, Sri Lanka.

Live site: <https://anushka172011.github.io/anushkabandara.github.io/>

It is a static site in plain HTML, CSS and JavaScript, with no build step and no framework, so GitHub Pages serves it as it is.

## Structure

```
index.html              All page content (one page, semantic sections)
404.html                Not-found page used by GitHub Pages
css/style.css           Design system (colours in :root) and responsive layout
js/main.js              Menu, active-section highlight, filters, lightbox, back-to-top
assets/img/             Full-size images (≤1400 px, JPEG)
assets/img/thumb/       Thumbnails (≤640 px) used on the page
assets/video/           Inverter demo video (720p, H.264) and its poster frame
assets/cv/              Downloadable CV (PDF)
assets/og-image.jpg     Social-media preview image (1200 × 630)
favicon.png, assets/apple-touch-icon.png
robots.txt, sitemap.xml SEO files
```

## Updating content

Everything is in `index.html`, and each block is marked by a comment such as `<!-- ===== PUBLICATIONS ===== -->`.

- **Add a publication:** copy one `<li class="pub">` block. Set `data-cat` to `journal`, `conference`, `review` or `other`; the filter buttons use this value. Put the status in the first `tag`: Published, Accepted, Preprint · under review, Poster or Extended abstract.
- **Add a project:** copy one `<article class="project">` block. `data-cat` can hold several of `ai grid pe inst`, separated by spaces.
- **Add a photo:** save the full image to `assets/img/name.jpg` (about 1400 px on the long side) and a copy to `assets/img/thumb/name.jpg` (about 640 px). Then link it as
  `<a class="lb" href="assets/img/name.jpg" data-caption="Caption"><img src="assets/img/thumb/name.jpg" alt="Description" loading="lazy"></a>`.
  Any `a.lb` link opens in the lightbox.
- **Update citation metrics:** edit the hero `stats` list and the publications intro, and keep the date.
- **Replace the CV:** overwrite `assets/cv/Anushka_Bandara_CV.pdf` and keep the file name.
- After a big change, update `<lastmod>` in `sitemap.xml`.

## Testing locally

```powershell
python -m http.server 8765 --directory .
```

Open <http://localhost:8765>. Before you publish, check the menu at mobile width, the filters, the lightbox and the CV download.

## Deployment (GitHub Pages)

The site deploys from the **`main`** branch, root folder (*Settings → Pages → Deploy from a branch*).

1. Review the redesign on the `redesign-2026` branch.
2. Merge it into `main`, either with a pull request on GitHub or locally:
   ```powershell
   git checkout main
   git merge redesign-2026
   git push origin main
   ```
3. GitHub Pages republishes in about a minute.

The original site is kept on the branch `backup-original-2026-12-24`.

## Notes

- There is no backend and no contact form. Contact is by email and profile links only.
- The site loads only one third-party resource: Google Fonts (Inter and Source Serif 4). It falls back to system fonts if they fail to load.
- No API keys or credentials are stored in this repository.
