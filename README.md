# Swayam Swastik Dash · Engineering Portfolio

Static portfolio site (plain HTML, CSS and JavaScript, no build step), hosted on GitHub Pages.

Live: https://machine-like.github.io/Portfolio/

## Edit the content

All text is in `index.html`.

- **Add a project chapter:** copy one `<section class="chapter">…</section>` block. Each `<img>` in `.stage`
  pairs with one `.step` caption in `.steps` (first image ↔ first step). Use `class="cut"` for renders on a
  plain/transparent background and `class="photo"` for photos that should fill the frame.
- **Images** go in `assets/img/` (`.webp`, `.jpg`, `.png`).
- **Résumé:** replace `resume.pdf` (keep the name).
- **Colour:** `--green` at the top of `style.css`.

## Updating the live site

On GitHub: **Add file → Upload files**, drop in the changed files, **Commit changes**. The site refreshes in a minute or two.

## Hosting from scratch (if you ever move it)

1. Create a **public** repository on GitHub.
2. Upload everything in this folder so `index.html` is at the top level.
3. **Settings → Pages → Deploy from a branch →** `main` / `(root)` → **Save**.
4. After 1–2 minutes the site is live at `https://USERNAME.github.io/REPO-NAME/`.
   Name the repo `USERNAME.github.io` instead to get the shorter `https://USERNAME.github.io`.
